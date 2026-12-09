import { ArrowLeft } from "lucide-react";
import { ActionLink } from "@leadora/ui/components";

export default function NotFound() {
  return (
    <main
      id="main"
      className="frame section documentation missing"
      tabIndex={-1}
    >
      <div className="section-intro">
        <p className="section-label">404 · Page unavailable</p>
        <h1>We couldn’t find that page.</h1>
        <p>
          Return to the LEADORA homepage or browse the project documentation.
        </p>
      </div>
      <div className="actions">
        <ActionLink href="/">
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </ActionLink>
        <ActionLink variant="secondary" href="/docs/">
          Read the docs
        </ActionLink>
      </div>
    </main>
  );
}
