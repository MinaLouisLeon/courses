// The same page twice: passing the user through every level, and providing it once with context.
import { useContext, useState } from "react";
import { UserContext, type User } from "./UserContext.ts";

// ----- With prop drilling: Layout and Header only pass `user` along
function UserMenuProps({ user }: { user: User | null }) {
  return <span className="badge">{user ? `Hi, ${user.name}` : "Sign in"}</span>;
}
function HeaderProps({ user }: { user: User | null }) {
  return <header className="row"><strong>ShopLite</strong> <UserMenuProps user={user} /></header>;
}
function LayoutProps({ user }: { user: User | null }) {
  return <div className="box"><HeaderProps user={user} /><p>Products…</p></div>;
}

// ----- With context: only the component that needs the user reads it
function UserMenu() {
  const user = useContext(UserContext);
  return <span className="badge">{user ? `Hi, ${user.name}` : "Sign in"}</span>;
}
function Header() {
  return <header className="row"><strong>ShopLite</strong> <UserMenu /></header>;
}
function Layout() {
  return <div className="box"><Header /><p>Products…</p></div>;
}

export function DrillingDemo() {
  const [user, setUser] = useState<User | null>(null);
  const toggle = () => setUser((u) => (u ? null : { name: "Layla", role: "customer" }));
  return (
    <div className="cols">
      <div className="card">
        <h2 className="h6">Prop drilling: App → Layout → Header → UserMenu</h2>
        <button type="button" onClick={toggle}>{user ? "Sign out" : "Sign in as Layla"}</button>
        <LayoutProps user={user} />
      </div>
      <div className="card">
        <h2 className="h6">Context: App provides, UserMenu reads</h2>
        <button type="button" onClick={toggle}>{user ? "Sign out" : "Sign in as Layla"}</button>
        <UserContext value={user}>
          <Layout />
        </UserContext>
      </div>
    </div>
  );
}
