import { Compass, FolderOpen, Layers3, ShieldCheck } from "lucide-react";
import { workflow } from "../content";

export function WorkspaceConcept() {
  return (
    <figure className="concept" aria-labelledby="concept-title">
      <figcaption className="concept-top">
        <span id="concept-title">
          <Layers3 size={16} aria-hidden="true" /> Workspace preview
        </span>
        <span className="concept-status">
          <i aria-hidden="true" /> Product concept
        </span>
      </figcaption>
      <div className="concept-body">
        <div className="concept-sidebar" aria-hidden="true">
          <div className="concept-nav-heading">Workspace</div>
          <div className="concept-selected">
            <Compass size={15} /> Discovery
          </div>
          <div>
            <ShieldCheck size={15} /> Intelligence
          </div>
          <div>
            <FolderOpen size={15} /> Pipeline
          </div>
        </div>
        <div className="concept-main">
          <span className="concept-path">
            Workspace <span aria-hidden="true">/</span> Discovery
          </span>
          <h2>Opportunity pipeline</h2>
          <p>Review the signals behind each opportunity.</p>
          <ol className="concept-stages">
            {workflow.slice(0, 4).map(({ title, icon: Icon, detail }) => (
              <li key={title}>
                <span className="concept-icon">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{detail}</small>
                </span>
              </li>
            ))}
          </ol>
          <div className="concept-foot">
            <span aria-hidden="true" /> Planned interface · No live lead data
          </div>
        </div>
      </div>
    </figure>
  );
}
