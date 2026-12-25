# AppCache (deprecated): for reading only

This is how offline pages were made **before** service workers. **It no longer works in any modern browser**:
AppCache was removed from Chrome, Edge and Firefox around 2020–2021, and Safari has removed it too.
Keep these files only to recognise AppCache in old projects.

- `index.html` has a `manifest="offline.appcache"` attribute on `<html>`.
- `offline.appcache` lists what to cache (`CACHE:`), what always needs the network (`NETWORK:`), and fallbacks (`FALLBACK:`).

See `../sw.js` for the modern way.
