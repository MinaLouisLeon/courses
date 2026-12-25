// Higher-order components: functions that take a component and return a new one with extra behaviour.
import { useState } from "react";

export function withLoading(Wrapped) {
  function WithLoading({ loading, ...props }) {
    if (loading) return <p role="status">Loading…</p>;
    return <Wrapped {...props} />; // pass every other prop through
  }
  WithLoading.displayName = `withLoading(${Wrapped.displayName || Wrapped.name || "Component"})`; // for DevTools
  return WithLoading;
}

export function withAuth(Wrapped, { fallback = <p>Please sign in to see this.</p> } = {}) {
  function WithAuth({ user, ...props }) {
    return user ? <Wrapped user={user} {...props} /> : fallback;
  }
  WithAuth.displayName = `withAuth(${Wrapped.displayName || Wrapped.name})`;
  return WithAuth;
}

// The hook version of the same idea, for comparison (Session 6 is about custom hooks)
export function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  return [on, () => setOn((v) => !v)];
}
