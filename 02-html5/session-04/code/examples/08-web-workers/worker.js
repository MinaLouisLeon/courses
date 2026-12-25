// A web worker runs in the background. It has no access to the DOM (no document, no window).
importScripts("primes.js");                    // load countPrimes()

self.addEventListener("message", (event) => {  // receive work from the page
  const count = countPrimes(event.data);
  self.postMessage(count);                     // send the result back
});
