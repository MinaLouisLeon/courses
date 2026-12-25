export default function ResultPanel({ result, error }) {
  return (
    <section className="panel" aria-live="polite">
      <h2>Result</h2>
      {error && <p className="error" role="alert">{error}</p>}
      {!error && !result && <p className="muted">Run a prompt to see the answer.</p>}
      {result && !error && (
        <>
          {typeof result.output === "string" ? (
            <pre className="answer">{result.output}</pre>
          ) : (
            <>
              <p className="valid">✓ Valid JSON{result.attempts > 1 ? ` (after ${result.attempts} attempts)` : ""}</p>
              <pre className="mono answer">{JSON.stringify(result.output, null, 2)}</pre>
            </>
          )}
          <p className="meta">{result.provider} · {result.model} · {result.ms} ms</p>
        </>
      )}
    </section>
  );
}
