import { ArrowLeft, ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import { ActionLink, Panel } from "@leadora/ui/components";
import { Dialog, Tabs } from "@leadora/ui/interactive";
import { projectFile, repository } from "../content";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata(
  "Documentation | LEADORA",
  "Explore the LEADORA blueprint, roadmap, local setup, security requirements, and Phase 01 verification report.",
  "/docs/",
);

const documents = [
  {
    title: "Product blueprint",
    description: "Product scope, architecture and data-source policy.",
    path: "docs/BLUEPRINT.md",
  },
  {
    title: "Development roadmap",
    description: "Planned phases and their acceptance criteria.",
    path: "docs/ROADMAP.md",
  },
  {
    title: "Local setup",
    description: "Requirements, startup commands and verification.",
    path: "README.md",
  },
  {
    title: "Phase 01 report",
    description: "Foundation implementation and measured checks.",
    path: "docs/PHASE_01_REPORT.md",
  },
  {
    title: "Design baseline",
    description: "Brand identity and accessibility requirements.",
    path: "docs/DESIGN.md",
  },
  {
    title: "Security requirements",
    description: "Threat model and release control requirements.",
    path: "docs/SECURITY.md",
  },
];

export default function Docs() {
  return (
    <main id="main" className="frame section documentation" tabIndex={-1}>
      <ActionLink href="/" variant="quiet">
        <ArrowLeft size={16} aria-hidden="true" /> Home
      </ActionLink>
      <div className="section-intro">
        <p className="section-label">Developer resources</p>
        <h1>Project documentation.</h1>
        <p>
          Read the approved project documents and follow development in the
          LEADORA repository.
        </p>
      </div>
      <ul className="feature-grid">
        {documents.map(({ title, description, path }) => (
          <li key={path}>
            <Panel className="feature-card">
              <span className="feature-icon">
                <BookOpen size={20} aria-hidden="true" />
              </span>
              <h2>
                <a href={projectFile(path)}>
                  {title} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </h2>
              <p>{description}</p>
            </Panel>
          </li>
        ))}
      </ul>
      <section className="docs-extra" aria-labelledby="contribute">
        <h2 id="contribute">Get involved</h2>
        <Tabs
          label="Development resources"
          items={[
            {
              label: "Setup",
              content: (
                <p>
                  Install the pinned dependencies and run the web and Worker
                  workspaces locally. See the{" "}
                  <a href={projectFile("README.md")}>setup instructions</a> for
                  versions and commands.
                </p>
              ),
            },
            {
              label: "Contribute",
              content: (
                <p>
                  Read the blueprint and roadmap before proposing a feature. Use{" "}
                  <a href={`${repository}/issues`}>GitHub issues</a> to discuss
                  scope and share reproducible bugs.
                </p>
              ),
            },
          ]}
        />
      </section>
      <section
        className="docs-extra"
        id="security"
        aria-labelledby="security-heading"
      >
        <span className="feature-icon">
          <ShieldCheck size={20} aria-hidden="true" />
        </span>
        <h2 id="security-heading">Security reporting</h2>
        <p>
          Check the{" "}
          <a href={`${repository}/security`}>repository Security page</a> for
          private reporting options. A dedicated disclosure contact is pending.
          Keep vulnerability details and sensitive data out of public issues.
        </p>
        <Dialog title="Before reporting" trigger="What to include securely">
          <p>
            Share the affected version, impacted component, observed behavior
            and relevant sanitized evidence through a private channel once
            maintainers provide one.
          </p>
        </Dialog>
      </section>
      <section className="docs-extra" aria-labelledby="notices">
        <h2 id="notices">Third-party notices</h2>
        <p>
          <a href="/licenses/inter.txt">Inter</a>,{" "}
          <a href="/licenses/outfit.txt">Outfit</a> and{" "}
          <a href="/licenses/lucide.txt">Lucide</a>.
        </p>
      </section>
    </main>
  );
}
