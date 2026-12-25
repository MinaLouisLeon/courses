// Loaded with the route's lazy() function the first time /admin is visited.
export function AdminRoute() {
  return (
    <>
      <h1>Store admin (lazy route)</h1>
      <p>This module was downloaded when you opened this page. Check the Network panel.</p>
    </>
  );
}
