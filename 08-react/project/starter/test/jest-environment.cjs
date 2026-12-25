// Jest's test environment: jsdom (a fake browser), plus Node's fetch, Request, Response and streams, which
// MSW and RTK Query need and jsdom doesn't have. Like the jest-fixed-jsdom package, but keeps jsdom's FormData:
// React builds a FormData from the <form> element when it's submitted, and Node's FormData can't read DOM elements.
const JSDOMEnvironment = require("jest-environment-jsdom").default;

class ShopLiteEnvironment extends JSDOMEnvironment {
  constructor(...args) {
    super(...args);
    this.customExportConditions = [""]; // load packages' Node builds, not their browser builds
    Object.assign(this.global, {
      TextDecoder, TextEncoder, TextDecoderStream, TextEncoderStream, ReadableStream, TransformStream, WritableStream,
      Blob, Headers, Request, Response, fetch, AbortController, AbortSignal, structuredClone, URL, URLSearchParams, BroadcastChannel,
    });
  }
}

module.exports = ShopLiteEnvironment;
