// Built by Vite in the first stage; served by nginx in the second. VITE_ variables are fixed at build time.
const title = import.meta.env.VITE_APP_TITLE ?? "Static site";
const builtAt = import.meta.env.VITE_BUILT_AT ?? "unknown";
document.querySelector("#app").innerHTML = `
  <h1>${title}</h1>
  <p>Built at ${builtAt}. This page was compiled in a Node.js stage and is served by nginx: no Node.js in the final image.</p>
  <p>Try a deep link like <a href="/products/lamp">/products/lamp</a>: nginx sends index.html for it.</p>
`;
