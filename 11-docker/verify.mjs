// node 11-docker/verify.mjs            (from the courses folder, with Docker Desktop running)
// Runs everything in the Docker course on this computer: the seven examples, the three tasks (the starters must fail,
// the solutions must pass) and ShopLite milestone 8. Everything it creates is removed at the end.
// The results go to the screen and to 11-docker/verify-log.txt.
//
//   node 11-docker/verify.mjs examples    only the examples   (also: tasks, shoplite)
import { spawnSync } from "node:child_process";
import { existsSync, rmSync, writeFileSync, appendFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const code = join(here, "session-01", "code");
const ex = (name) => join(code, "examples", name);
const shoplite = join(here, "..", "shoplite");
const logFile = join(here, "verify-log.txt");
const only = process.argv[2];

writeFileSync(logFile, `Docker course check, ${new Date().toISOString()}\n`);
const log = (line = "") => {
  console.log(line);
  appendFileSync(logFile, line + "\n");
};

function sh(cmd, args, { cwd, input } = {}) {
  const started = Date.now();
  const r = spawnSync(cmd, args, { cwd, input, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
  const out = (r.stdout ?? "") + (r.stderr ?? "") + (r.error ? String(r.error) : "");
  return { ok: r.status === 0, status: r.status, out, stdout: r.stdout ?? "", seconds: (Date.now() - started) / 1000 };
}
const docker = (args, opts) => sh("docker", args, opts);
const compose = (dir, args, opts = {}) => docker(["compose", ...args], { cwd: dir, ...opts });

let passed = 0;
const failures = [];
let section = "";
function check(ok, label, detail = "") {
  const tail = String(detail).trim().split("\n").slice(-12).join("\n      ");
  log(`  ${ok ? "PASS" : "FAIL"}  ${label}${!ok && tail ? `\n      ${tail}` : ""}`);
  if (ok) passed++;
  else failures.push(`${section}: ${label}`);
  return ok;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, tries = 20) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
      return { status: res.status, headers: res.headers, text: await res.text() };
    } catch {
      await sleep(1000);
    }
  }
  return { status: 0, headers: new Headers(), text: "no answer" };
}
// After a restart, a kept-alive connection from before can fail once: try again
async function send(url, options = {}, tries = 10) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { ...options, signal: AbortSignal.timeout(8000) });
      const text = await res.text();
      return { status: res.status, text, body: json(text) };
    } catch (e) {
      last = e;
      await sleep(1000);
    }
  }
  return { status: 0, text: String(last?.cause ?? last), body: null };
}
const json = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};
async function healthy(container, seconds = 90) {
  for (let i = 0; i < seconds; i++) {
    const s = docker(["inspect", "-f", "{{.State.Health.Status}}", container]).stdout.trim();
    if (s === "healthy") return true;
    if (s === "unhealthy") return false;
    await sleep(1000);
  }
  return false;
}
function start(name) {
  section = name;
  log(`\n== ${name}`);
}

// ---------------------------------------------------------------- the computer
start("Docker on this computer");
const version = docker(["version", "--format", "{{.Client.Version}} / {{.Server.Version}} ({{.Server.Os}}/{{.Server.Arch}})"]);
if (!check(version.ok, `docker version: ${version.stdout.trim()}`, version.out)) {
  log("\nDocker isn't answering. Start Docker Desktop, wait for 'Engine running', and run this again.");
  process.exit(1);
}
const cv = docker(["compose", "version", "--short"]);
check(cv.ok, `docker compose version: ${cv.stdout.trim()}`, cv.out);
log(`  node ${process.version} on ${process.platform}`);

// ---------------------------------------------------------------- examples
async function examples() {
  start("Example 01: a first image");
  let r = docker(["build", "-t", "verify/hello", "."], { cwd: ex("01-first-image") });
  if (check(r.ok, `build (${r.seconds.toFixed(0)} s)`, r.out)) {
    docker(["rm", "-f", "verify-hello"]);
    r = docker(["run", "-d", "--name", "verify-hello", "-p", "127.0.0.1:18101:3000", "-e", "GREETING=Ahlan", "verify/hello"]);
    const res = await get("http://127.0.0.1:18101/");
    const body = json(res.text);
    check(body?.greeting === "Ahlan" && body?.platform === "linux", `GET / → ${res.text.slice(0, 90)}`, r.out);
    r = docker(["stop", "verify-hello"]);
    check(r.ok && r.seconds < 5, `docker stop in ${r.seconds.toFixed(1)} s (the server handles SIGTERM)`, r.out);
    docker(["rm", "-f", "verify-hello"]);
  }

  start("Example 02: careless vs careful Dockerfile");
  const b1 = docker(["build", "-f", "Dockerfile.careless", "-t", "verify/notes:careless", "."], { cwd: ex("02-best-practices") });
  const b2 = docker(["build", "-t", "verify/notes:careful", "."], { cwd: ex("02-best-practices") });
  check(b1.ok, "build Dockerfile.careless", b1.out);
  if (check(b2.ok, "build Dockerfile (careful)", b2.out)) {
    const idCareless = docker(["run", "--rm", "verify/notes:careless", "id", "-u"]).stdout.trim();
    const idCareful = docker(["run", "--rm", "verify/notes:careful", "id", "-u"]).stdout.trim();
    check(idCareless === "0" && idCareful === "1000", `careless runs as uid ${idCareless}, careful as uid ${idCareful}`);
    const envCareless = docker(["run", "--rm", "verify/notes:careless", "ls", "-a"]).stdout;
    const envCareful = docker(["run", "--rm", "verify/notes:careful", "ls", "-a"]).stdout;
    check(/\.env\b/.test(envCareless) && !/\.env\b/.test(envCareful), "only the careless image contains .env");
    docker(["rm", "-f", "verify-notes"]);
    docker(["run", "-d", "--name", "verify-notes", "-p", "127.0.0.1:18102:3000", "verify/notes:careful"]);
    check(await healthy("verify-notes"), "the careful container becomes healthy (HEALTHCHECK)");
    const res = await get("http://127.0.0.1:18102/health");
    check(res.status === 200, `GET /health → ${res.status}`);
    r = docker(["stop", "verify-notes"]);
    check(r.seconds < 5, `docker stop in ${r.seconds.toFixed(1)} s (exec-form CMD)`);
    docker(["rm", "-f", "verify-notes"]);
  }

  start("Example 03: multi-stage build, nginx");
  r = docker(["build", "-t", "verify/site", "--build-arg", "APP_TITLE=Verify", "--build-arg", `BUILT_AT=${new Date().toISOString()}`, "."], {
    cwd: ex("03-multi-stage"),
  });
  if (check(r.ok, `build (${r.seconds.toFixed(0)} s)`, r.out)) {
    docker(["rm", "-f", "verify-site"]);
    docker(["run", "-d", "--name", "verify-site", "-p", "127.0.0.1:18103:80", "verify/site"]);
    const home = await get("http://127.0.0.1:18103/");
    check(home.status === 200 && home.text.includes("<"), `GET / → ${home.status}`);
    const deep = await get("http://127.0.0.1:18103/products/lamp");
    check(deep.status === 200 && deep.text === home.text, `deep link /products/lamp → ${deep.status} (index.html)`);
    const asset = home.text.match(/\/assets\/[^"]+\.js/)?.[0];
    const a = asset ? await get(`http://127.0.0.1:18103${asset}`) : { headers: new Headers() };
    check(/immutable/.test(a.headers.get("cache-control") ?? ""), `${asset} → Cache-Control: ${a.headers.get("cache-control")}`);
    check(await healthy("verify-site"), "healthy");
    docker(["rm", "-f", "verify-site"]);
  }

  start("Example 04: Docker Compose (api + MongoDB)");
  const c4 = ex("04-compose");
  compose(c4, ["down", "-v"]);
  r = compose(c4, ["up", "-d", "--build", "--wait", "--wait-timeout", "180"]);
  if (check(r.ok, `up --build --wait (${r.seconds.toFixed(0)} s)`, r.out + compose(c4, ["logs", "--tail", "20", "api"]).out)) {
    const one = json((await get("http://127.0.0.1:3005/")).text);
    const two = json((await get("http://127.0.0.1:3005/")).text);
    check(one && two && two.visits === one.visits + 1, `visits ${one?.visits} → ${two?.visits}`);
    r = compose(c4, ["--profile", "test", "run", "--rm", "tests"]);
    check(r.ok, "the tests service passes (--profile test)", r.out);
    compose(c4, ["down"]);
    compose(c4, ["up", "-d", "--wait"]);
    const three = json((await get("http://127.0.0.1:3005/")).text); // the tests above counted a few visits too
    check(three?.visits > (two?.visits ?? Infinity), `after down and up the count continues: ${two?.visits} → ${three?.visits} (volume)`);
  }
  compose(c4, ["down", "-v"]);

  start("Example 05: networking");
  const c5 = ex("05-networking");
  compose(c5, ["down", "-v"]);
  r = compose(c5, ["up", "-d", "--build", "--wait", "--wait-timeout", "180"]);
  if (check(r.ok, `up --build --wait (${r.seconds.toFixed(0)} s)`, r.out)) {
    const res = await get("http://127.0.0.1:8085/api/");
    check(res.status === 200, `host → proxy → api → db: GET /api/ → ${res.status} ${res.text.slice(0, 60)}`);
    r = compose(c5, ["--profile", "tools", "run", "--rm", "toolbox"]);
    const lines = r.stdout;
    check(/api\s+→\s+\d/.test(lines) && /db\s+→\s+ENOTFOUND/.test(lines), "toolbox on frontend: api resolves, db doesn't", lines || r.out);
    const internal = docker(["network", "inspect", "tiers_backend", "-f", "{{.Internal}}"]).stdout.trim();
    check(internal === "true", `backend network internal: ${internal}`);
    r = docker(["run", "--rm", "--network", "none", "verify/hello", "node", "-e", "console.log(Object.keys(require('os').networkInterfaces()).join(','))"]);
    check(r.stdout.trim() === "lo", `--network none → interfaces: ${r.stdout.trim()}`, r.out);
  }
  compose(c5, ["down", "-v"]);

  start("Example 06: volumes and bind mounts");
  const c6 = ex("06-volumes");
  compose(c6, ["down", "-v"]);
  r = compose(c6, ["up", "-d", "--wait", "--wait-timeout", "120"]);
  if (check(r.ok, "up --wait", r.out)) {
    const page = await get("http://127.0.0.1:8086/");
    check(page.status === 200, `bind-mounted site: GET / → ${page.status}`);
    await sleep(4000);
    const logText = (await get("http://127.0.0.1:8086/log/visits.txt")).text;
    check(logText.trim().split("\n").length >= 2, `named volume shared between containers: ${logText.trim().split("\n").length} lines`);
    const ro = compose(c6, ["exec", "-T", "web", "sh", "-c", "touch /usr/share/nginx/html/x 2>&1; echo $?"]).stdout.trim();
    check(ro !== "0", "the bind mount is read-only inside web");
  }
  compose(c6, ["down", "-v"]);

  start("Example 07: a local registry");
  const c7 = ex("07-registry");
  compose(c7, ["down", "-v"]);
  r = compose(c7, ["up", "-d", "--wait", "--wait-timeout", "120"]);
  if (check(r.ok, "registry:3 up", r.out)) {
    docker(["tag", "verify/hello", "localhost:5000/hello:1.0.0"]);
    r = docker(["push", "localhost:5000/hello:1.0.0"]);
    check(r.ok, "push localhost:5000/hello:1.0.0", r.out);
    const cat = json((await get("http://127.0.0.1:5000/v2/_catalog")).text);
    check(cat?.repositories?.includes("hello"), `catalog: ${JSON.stringify(cat)}`);
    docker(["rmi", "localhost:5000/hello:1.0.0"]);
    r = docker(["pull", "localhost:5000/hello:1.0.0"]);
    check(r.ok && /Digest: sha256:/.test(r.out), "pull it back (with its digest)", r.out);
    docker(["rmi", "localhost:5000/hello:1.0.0"]);
  }
  compose(c7, ["down", "-v"]);
}

// ---------------------------------------------------------------- tasks
function tasks() {
  const checker = join(code, "scripts", "check.mjs");
  for (const t of ["01-dockerfile", "02-compose", "03-debug-compose"]) {
    start(`Task ${t}`);
    let r = sh(process.execPath, [checker, `solutions/${t}`], { cwd: code });
    const summary = (out) => out.trim().split("\n").filter((l) => /^[✔✘]/.test(l.trim())).length;
    check(r.ok, `the solution passes the checker (${summary(r.out)} checks, ${r.seconds.toFixed(0)} s)`, r.out);
    r = sh(process.execPath, [checker, `tasks/${t}`], { cwd: code });
    check(!r.ok, `the starter fails the checker, as it should (${(r.out.match(/✘/g) ?? []).length} failing)`, r.out);
    appendFileSync(logFile, `      starter output:\n${r.out.trim().split("\n").slice(0, 14).map((l) => "        " + l).join("\n")}\n`);
  }
}

// ---------------------------------------------------------------- ShopLite
async function shop() {
  start("ShopLite milestone 8");
  const envFile = join(shoplite, "api", ".env");
  const madeEnv = !existsSync(envFile);
  if (madeEnv) copyFileSync(join(shoplite, "api", ".env.example"), envFile); // removed again at the end
  const p = ["-p", "shoplite-verify"];
  const run = (args) => docker(["compose", ...p, ...args], { cwd: shoplite, env: process.env });
  process.env.WEB_PORT = "18180";
  const B = "http://127.0.0.1:18180";
  try {
    run(["down", "-v"]);
    let r = run(["up", "-d", "--build", "--wait", "--wait-timeout", "240"]);
    if (!check(r.ok, `up --build --wait (${r.seconds.toFixed(0)} s)`, r.out + run(["logs", "--tail", "30", "api", "web"]).out)) return;
    const ps = run(["ps", "--format", "{{.Service}} {{.Status}} {{.Ports}}"]).stdout.trim();
    log(ps.split("\n").map((l) => "      " + l).join("\n"));
    check(!/27017->|4000->/.test(ps), "only web publishes a port");
    r = run(["run", "--rm", "seed"]);
    check(/Seeded 6 products/.test(r.out), "seed: 6 products and the admin", r.out);
    const page = await get(`${B}/`);
    check(page.status === 200 && /<div id="root"/.test(page.text), `GET / → ${page.status}`);
    const deep = await get(`${B}/products/mouse`);
    check(deep.status === 200, `deep link /products/mouse → ${deep.status}`);
    const health = await get(`${B}/api/health`);
    check(json(health.text)?.db === "up", `GET /api/health → ${health.text}`);
    const products = json((await get(`${B}/api/products`)).text);
    check(Array.isArray(products) && products.length === 6, `GET /api/products → ${products?.length} products`);
    const email = `verify-${Date.now()}@example.com`;
    const reg = await send(`${B}/api/auth/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "Verify Script", email, password: "password123" }),
    });
    check(reg.status === 201 && reg.body?.token, `register through nginx → ${reg.status}`, JSON.stringify(reg.body));
    const order = await send(`${B}/api/orders`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${reg.body?.token}` },
      body: JSON.stringify({
        lines: [{ id: "mouse", qty: 1 }],
        customer: { fullName: "Verify Script", mobile: "010 1234 5678", email: null },
        address: { governorate: "Gharbia", city: "Tanta", street: "5 El Bahr Street" },
        payment: "cod",
        coupon: "",
      }),
    });
    check(order.status === 201 && /^SL-\d+/.test(order.body?.id ?? ""), `order → ${order.status} ${order.body?.id ?? JSON.stringify(order.body)}`);
    run(["down"]);
    r = run(["up", "-d", "--wait", "--wait-timeout", "120"]);
    const mine = await send(`${B}/api/orders/mine`, { headers: { authorization: `Bearer ${reg.body?.token}` } });
    check(
      r.ok && Array.isArray(mine.body) && mine.body.some((o) => o.id === order.body?.id),
      "after down and up the order is still there (mongo-data volume)",
      `${mine.status} ${mine.text.slice(0, 200)}\n${r.out}`,
    );
    const uid = run(["exec", "-T", "api", "id", "-u"]).stdout.trim();
    check(uid === "1000", `the API runs as uid ${uid}`);
    const files = run(["exec", "-T", "api", "ls", "-a", "/app/api"]).stdout.split(/\s+/).filter(Boolean);
    check(!files.includes(".env") && !files.includes("test"), `in the API image: ${files.filter((f) => !f.startsWith(".")).join(", ")}`);
    r = run(["--profile", "test", "run", "--rm", "api-test"]);
    check(r.ok && /\d+ passed/.test(r.out) && !/failed/.test(r.out), `api-test: ${r.out.match(/(\d+) passed/)?.[1] ?? 0} API tests pass against the stack's MongoDB`, r.out);
  } finally {
    run(["--profile", "test", "--profile", "tools", "down", "-v", "--remove-orphans"]);
    if (madeEnv) rmSync(envFile);
  }
}

if (!only || only === "examples") await examples();
if (!only || only === "tasks") tasks();
if (!only || only === "shoplite") await shop();

section = "cleanup";
for (const image of ["verify/hello", "verify/notes:careless", "verify/notes:careful", "verify/site"]) docker(["rmi", "-f", image]);

log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) log(failures.map((f) => "  - " + f).join("\n"));
log(`\nLog: ${logFile}`);
process.exit(failures.length ? 1 : 0);
