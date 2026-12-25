// node scripts/check.mjs tasks/01-dockerfile   (or tasks/02-compose, tasks/03-debug-compose, solutions/…)
// Checks a task with the Docker CLI: builds, runs, inspects and probes it, then removes everything it created.
// Works on Windows, macOS and Linux with Docker Desktop or Docker Engine running.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, appendFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";

const folder = process.argv[2]?.replace(/[\\/]$/, "");
if (!folder || !existsSync(folder)) {
  console.error("Usage: node scripts/check.mjs tasks/<task>   (01-dockerfile, 02-compose or 03-debug-compose)");
  process.exit(2);
}
const dir = resolve(folder);
const task = basename(dir);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function sh(cmd, args, { input } = {}) {
  const r = spawnSync(cmd, args, { encoding: "utf8", input, maxBuffer: 64 * 1024 * 1024 });
  return { ok: r.status === 0, status: r.status, out: (r.stdout ?? "") + (r.stderr ?? ""), stdout: r.stdout ?? "" };
}
const docker = (...args) => sh("docker", args);

let passed = 0;
let failed = 0;
function result(ok, label, detail = "") {
  console.log(`${ok ? "✔" : "✘"} ${label}${!ok && detail ? `\n    ${detail.trim().split("\n").slice(-6).join("\n    ")}` : ""}`);
  ok ? passed++ : failed++;
  return ok;
}

async function waitFor(fn, seconds) {
  const end = Date.now() + seconds * 1000;
  while (Date.now() < end) {
    try {
      const value = await fn();
      if (value) return value;
    } catch {
      // not yet
    }
    await sleep(500);
  }
  return null;
}

async function get(url, init) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(5000) });
  return { status: res.status, text: await res.text() };
}

if (!docker("version", "--format", "{{.Server.Version}}").ok) {
  console.error("Docker isn't answering. Start Docker Desktop (or the Docker service) and try again.");
  process.exit(2);
}

// ---------------------------------------------------------------- Task 01: a production-ready Dockerfile
async function checkDockerfile() {
  const image = "task01-check";
  const container = "task01-check";
  docker("rm", "-f", container);

  const build = docker("build", "-t", image, dir);
  if (!result(build.ok, "1. The image builds", build.out)) return;

  const config = JSON.parse(docker("image", "inspect", image, "--format", "{{json .Config}}").stdout);
  const workdir = config.WorkingDir || "/";

  const uid = docker("run", "--rm", "--entrypoint", "id", image, "-u").stdout.trim();
  result(uid !== "" && uid !== "0", "2. It runs as a non-root user", `id -u printed "${uid}" (0 is root)`);

  const listing = docker("run", "--rm", "--entrypoint", "sh", image, "-c", `cd "${workdir}" && ls -a && echo --- && ls node_modules 2>/dev/null`).stdout;
  const [top, modules = ""] = listing.split("---");
  const files = top.split(/\s+/).filter(Boolean);
  const hasExpress = /\bexpress\b/.test(modules);
  const hasPrettier = /\bprettier\b/.test(modules);
  result(hasExpress && !hasPrettier, "3. Production dependencies only (express, no prettier)",
    !hasExpress ? "express isn't in node_modules" : "prettier (a devDependency) is in node_modules: install with npm ci --omit=dev");
  const leaked = [".env", "test", "Dockerfile", ".git"].filter((f) => files.includes(f));
  result(leaked.length === 0, "4. No .env, test/ or Dockerfile in the image", `found in ${workdir}: ${leaked.join(", ")}`);

  const cmd = config.Cmd ?? [];
  const shellForm = cmd[0] === "/bin/sh" && cmd[1] === "-c";
  result(cmd.length > 0 && !shellForm, "5. CMD in exec form", `CMD is ${JSON.stringify(cmd)}`);

  const run = docker("run", "-d", "--name", container, "-p", "8181:3000", image);
  if (!run.ok) {
    result(false, "6. A HEALTHCHECK, and the container becomes healthy", run.out);
    result(false, "7. docker stop takes less than 3 seconds", run.out);
  } else {
    const healthy = config.Healthcheck?.Test?.length
      ? await waitFor(() => docker("inspect", container, "--format", "{{.State.Health.Status}}").stdout.trim() === "healthy", 45)
      : null;
    const answered = await waitFor(async () => (await get("http://localhost:8181/health")).status === 200, 20);
    result(Boolean(config.Healthcheck?.Test?.length && healthy), "6. A HEALTHCHECK, and the container becomes healthy",
      config.Healthcheck?.Test?.length ? `status: ${docker("inspect", container, "--format", "{{.State.Health.Status}}").stdout.trim()}` : "the image has no HEALTHCHECK");
    if (!answered) console.log("    (the API didn't answer on http://localhost:8181/health)");
    const start = Date.now();
    docker("stop", container);
    const seconds = (Date.now() - start) / 1000;
    result(seconds < 3, "7. docker stop takes less than 3 seconds", `it took ${seconds.toFixed(1)} s: the process didn't get SIGTERM, so Docker waited 10 s and killed it`);
  }
  docker("rm", "-f", container);

  // 8: change a source file in a copy of the task, rebuild, and look for "CACHED" on the install step
  const copy = mkdtempSync(join(tmpdir(), "task01-"));
  cpSync(dir, copy, { recursive: true });
  appendFileSync(join(copy, "src", "server.js"), `\n// changed by the check at ${new Date().toISOString()}\n`);
  const rebuild = docker("build", "--progress=plain", "-t", `${image}:rebuild`, copy);
  const steps = new Map();
  for (const line of rebuild.out.split("\n")) {
    const m = line.match(/^#(\d+) (.*)$/);
    if (m) steps.set(m[1], `${steps.get(m[1]) ?? ""}\n${m[2]}`);
  }
  const install = [...steps.values()].find((s) => /RUN .*npm (ci|install|i)\b/.test(s));
  result(Boolean(install && /\bCACHED\b/.test(install)), "8. Changing src/ doesn't reinstall dependencies (npm ci is CACHED)",
    install ? "the install step ran again: copy package*.json and install before copying src/" : "no npm ci / npm install step found");
  rmSync(copy, { recursive: true, force: true });
  docker("image", "rm", "-f", image, `${image}:rebuild`);
}

// ---------------------------------------------------------------- Tasks 02 and 03: the notes app in Compose
async function checkCompose(port, { isolation }) {
  const file = join(dir, "compose.yaml");
  const compose = (...args) => docker("compose", "-f", file, ...args);
  const project = JSON.parse(compose("config", "--format", "json").stdout || "{}").name;
  compose("down", "-v", "--remove-orphans");

  const cfg = compose("config", "--quiet");
  if (!result(cfg.ok, "compose.yaml is valid", cfg.out)) return;

  const up = compose("up", "-d", "--build", "--wait", "--wait-timeout", "150");
  if (!result(up.ok, "1. docker compose up --wait: every service running and healthy", up.out)) {
    // What a developer would look at next: which containers are in trouble, and what the app services printed
    console.log(compose("ps", "-a", "--format", "table {{.Service}}\t{{.Status}}\t{{.Ports}}").out.split("\n").map((l) => `    ${l}`).join("\n"));
    const appServices = compose("config", "--services").stdout.split("\n").filter((s) => s && s !== "db");
    const logs = compose("logs", "--no-color", "--tail", "8", ...appServices).out.trim();
    if (logs) console.log(logs.split("\n").map((l) => `    ${l.slice(0, 160)}`).join("\n"));
    compose("down", "-v", "--remove-orphans");
    return;
  }

  const page = await waitFor(async () => (await get(`http://localhost:${port}/`)).text.includes("<h1>Notes</h1>"), 15);
  result(Boolean(page), `2a. The page answers on http://localhost:${port}`);
  const health = await waitFor(async () => {
    const r = await get(`http://localhost:${port}/api/health`);
    return r.status === 200 && JSON.parse(r.text).db === "up";
  }, 20);
  result(Boolean(health), "2b. /api/health answers through the web container", "no {status: ok, db: up} on /api/health");

  const text = `check-${Date.now()}`;
  const posted = await get(`http://localhost:${port}/api/notes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) }).catch(() => ({ status: 0 }));
  compose("down");
  const again = compose("up", "-d", "--wait", "--wait-timeout", "150");
  const kept = again.ok && (await waitFor(async () => (await get(`http://localhost:${port}/api/notes`)).text.includes(text), 20));
  result(posted.status === 201 && Boolean(kept), "3. Notes survive docker compose down and up", posted.status !== 201 ? `POST /api/notes answered ${posted.status}` : "the note was gone after down + up: is /data/db on a named volume?");

  const services = compose("ps", "--format", "json").stdout.trim().split("\n").filter(Boolean).flatMap((l) => {
    const parsed = JSON.parse(l);
    return Array.isArray(parsed) ? parsed : [parsed];
  });
  const published = services.filter((s) => (s.Publishers ?? []).some((p) => p.PublishedPort)).map((s) => s.Service);
  result(published.length === 1 && published[0] === "web", "4. Only web is published on the host", `published: ${published.join(", ") || "nothing"}`);

  if (isolation) {
    const internal = docker("network", "inspect", `${project}_backend`, "--format", "{{.Internal}}").stdout.trim();
    const webNets = docker("inspect", `${project}-web-1`, "--format", "{{json .NetworkSettings.Networks}}").stdout;
    const reach = compose("exec", "-T", "web", "wget", "-q", "-T", "3", "-O", "/dev/null", "http://db:27017");
    result(internal === "true" && !reach.ok && !webNets.includes("backend"), "5. backend is internal, and web can't reach the database",
      `backend internal: ${internal || "(no network named backend)"}; web on backend: ${webNets.includes("backend")}; web reached db: ${reach.ok}`);
  }
  compose("down", "-v", "--remove-orphans");
}

console.log(`Checking ${folder}\n`);
if (task.startsWith("01")) await checkDockerfile();
else if (task.startsWith("02")) await checkCompose(8182, { isolation: true });
else if (task.startsWith("03")) await checkCompose(8183, { isolation: false });
else {
  console.error(`No checks for "${task}"`);
  process.exit(2);
}
console.log(failed ? `\n${failed} check(s) failed, ${passed} passed.` : `\nAll ${passed} checks passed.`);
process.exit(failed ? 1 : 0);
