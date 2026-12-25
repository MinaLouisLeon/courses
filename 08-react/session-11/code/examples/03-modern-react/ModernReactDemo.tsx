// React 19: Actions (useActionState, useFormStatus), useOptimistic, use(promise), <Activity>, useEffectEvent.
import { Activity, Suspense, use, useActionState, useEffect, useEffectEvent, useOptimistic, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import { failures, subscribe, toggleLike } from "./api.ts";

// ---- 1. A form Action: the function receives the FormData; React tracks pending and the returned state
function SubmitButton() {
  const { pending } = useFormStatus(); // reads the status of the <form> it's inside
  return <button type="submit" className="primary" disabled={pending}>{pending ? "Subscribing…" : "Subscribe"}</button>;
}

function Newsletter() {
  const [state, formAction] = useActionState(async (_previous: { message: string; ok: boolean }, form: FormData) => {
    try {
      await subscribe(String(form.get("email")));
      return { ok: true, message: "Subscribed. Check your inbox." };
    } catch (error) {
      return { ok: false, message: (error as Error).message };
    }
  }, { ok: false, message: "" });
  return (
    <form action={formAction} className="card">
      <h2 className="h6">useActionState + useFormStatus</h2>
      <label className="field">Email <input name="email" type="email" required /></label>
      <SubmitButton />
      <p role={state.ok ? "status" : "alert"} className={state.ok ? "" : "error"}>{state.message}</p>
    </form>
  );
}

// ---- 2. useOptimistic: show the result at once, roll back if the server says no
function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [optimisticLiked, setOptimistic] = useOptimistic(liked);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  return (
    <div className="card">
      <h2 className="h6">useOptimistic</h2>
      <button
        type="button"
        aria-pressed={optimisticLiked}
        className={isPending ? "pending" : ""}
        onClick={() =>
          startTransition(async () => {
            setError("");
            setOptimistic(!liked); // shown immediately
            try {
              setLiked(await toggleLike("lamp", !liked)); // the real value when the server answers
            } catch (e) {
              setError((e as Error).message); // the optimistic value disappears by itself: back to `liked`
            }
          })
        }
      >
        {optimisticLiked ? "♥ Saved" : "♡ Save"}
      </button>
      <label className="hint"><input type="checkbox" onChange={(e) => (failures.next = e.target.checked)} /> Make the next request fail</label>
      {error && <p role="alert" className="error">{error}</p>}
    </div>
  );
}

// ---- 3. use(promise) with Suspense: read a promise during render (create it outside the component, or cache it)
const deliveryPromise = new Promise<string>((resolve) => setTimeout(() => resolve("Tomorrow, before 9 pm"), 800));

function DeliveryEstimate() {
  const estimate = use(deliveryPromise); // suspends until the promise resolves
  return <p>Delivery to Cairo: <strong>{estimate}</strong></p>;
}

// ---- 4. <Activity>: hide part of the UI but keep its state (and pre-render it at low priority)
function Counter() {
  const [n, setN] = useState(0);
  return <button type="button" onClick={() => setN((x) => x + 1)}>Clicked {n} times</button>;
}

// ---- 5. useEffectEvent: read the latest values in an effect without making them dependencies
function Ticker({ label }: { label: string }) {
  const [log, setLog] = useState<string[]>([]);
  const onTick = useEffectEvent(() => setLog((l) => [...l.slice(-2), `${label} at ${new Date().toLocaleTimeString("en-GB")}`]));
  useEffect(() => {
    const id = setInterval(onTick, 2000);
    return () => clearInterval(id);
  }, []); // the interval isn't restarted when label changes, but onTick still sees the new label
  return <ul className="log">{log.map((l, i) => <li key={i}>{l}</li>)}</ul>;
}

export function ModernReactDemo() {
  const [showCounter, setShowCounter] = useState(true);
  const [label, setLabel] = useState("Stock checked");
  return (
    <div className="cols">
      <Newsletter />
      <LikeButton />
      <div className="card">
        <h2 className="h6">use(promise) + Suspense</h2>
        <Suspense fallback={<p role="status">Estimating delivery…</p>}>
          <DeliveryEstimate />
        </Suspense>
      </div>
      <div className="card">
        <h2 className="h6">&lt;Activity&gt;</h2>
        <button type="button" onClick={() => setShowCounter((s) => !s)}>{showCounter ? "Hide" : "Show"}</button>
        <Activity mode={showCounter ? "visible" : "hidden"}>
          <p><Counter /></p>
        </Activity>
        <p className="hint">Hide and show it again: the count is kept (with a conditional render it would reset).</p>
      </div>
      <div className="card">
        <h2 className="h6">useEffectEvent</h2>
        <label>Label <input value={label} onChange={(e) => setLabel(e.target.value)} /></label>
        <Ticker label={label} />
      </div>
    </div>
  );
}
