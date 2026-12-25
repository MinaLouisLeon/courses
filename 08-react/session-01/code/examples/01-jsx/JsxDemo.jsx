import { JsxBasics } from "./JsxBasics.jsx";
import { compiledClassic, compiledWithRuntime } from "./Compiled.js";

export function JsxDemo() {
  return (
    <div className="cols">
      <div>
        <h2>JSX</h2>
        <JsxBasics />
      </div>
      <div>
        <h2>The same thing without JSX</h2>
        {compiledWithRuntime("jsx() and jsxs()")}
        {compiledClassic("React.createElement()")}
        <p className="hint">Elements are plain objects: open the console and run <code>console.log(&lt;h3&gt;Hi&lt;/h3&gt;)</code> in a component.</p>
      </div>
    </div>
  );
}
