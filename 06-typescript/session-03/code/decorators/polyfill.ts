// Decorator metadata uses Symbol.metadata, which Node.js 22 doesn't have yet. This adds it (import it first).
(Symbol as { metadata?: symbol }).metadata ??= Symbol("Symbol.metadata");
export {};
