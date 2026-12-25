import { ActionForm, ControlledForm, UncontrolledForm } from "./Forms.jsx";

export function FormsDemo() {
  return (
    <div className="cols">
      <div className="card"><h3>Controlled</h3><ControlledForm /></div>
      <div className="card"><h3>Uncontrolled + FormData</h3><UncontrolledForm /></div>
      <div className="card"><h3>Form actions (React 19)</h3><ActionForm /></div>
    </div>
  );
}
