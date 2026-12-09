import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CodeXml,
  Plus,
} from "lucide-react";
import { ActionLink, Badge, Disclosure, Panel } from "@leadora/ui/components";
import { features, questions, repository, workflow } from "./content";
import { WorkspaceConcept } from "./components/concept";
import { pageMetadata } from "./metadata";

export const metadata = pageMetadata(
  "LEADORA | AI Lead Intelligence",
  "Explore LEADORA, an AI lead intelligence project by LH & Co. Labs. See the planned workflow, roadmap and open-source direction.",
  "/",
);

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero">
        <div className="frame hero-grid">
          <div className="hero-copy">
            <p className="section-label">
              <span aria-hidden="true" /> AI Lead Intelligence
            </p>
            <h1>
              Discover. Qualify.
              <br />
              <em>Connect. Grow.</em>
            </h1>
            <p className="hero-summary">
              LEADORA is building a workspace to find promising businesses,
              assess opportunities, and manage the conversations that follow.
            </p>
            <div className="actions">
              <ActionLink href="#workflow">
                Explore the workflow <ArrowRight size={17} aria-hidden="true" />
              </ActionLink>
              <ActionLink href={repository} variant="secondary">
                <CodeXml size={17} aria-hidden="true" /> View on GitHub
              </ActionLink>
            </div>
            <a className="hero-note" href="#open-source">
              <span aria-hidden="true" /> In development{" "}
              <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
          <WorkspaceConcept />
        </div>
      </section>

      <section id="features" tabIndex={-1} className="section features">
        <div className="frame">
          <div className="section-intro">
            <p className="section-label">Product capabilities</p>
            <h2>From first signal to follow-up.</h2>
            <p>
              The planned capabilities cover the work before outreach and the
              steps that follow. Today, you can explore the public site,
              documentation, and local foundation.
            </p>
          </div>
          <ul className="feature-grid">
            {features.map(({ title, description, icon: Icon }) => (
              <li key={title}>
                <Panel className="feature-card">
                  <div className="feature-top">
                    <span className="feature-icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <Badge>Planned</Badge>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Panel>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="workflow" tabIndex={-1} className="section workflow">
        <div className="frame">
          <div className="section-intro">
            <p className="section-label">How it works</p>
            <h2>One workflow, six steps.</h2>
            <p>
              Start with a business search, review the evidence, then decide
              where to spend your time.
            </p>
          </div>
          <ol className="workflow-grid">
            {workflow.map(({ title, detail, icon: Icon }) => (
              <li key={title}>
                <span className="step-icon">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          <p className="workflow-note">
            This workflow is planned. The public foundation is available for
            local review.
          </p>
        </div>
      </section>

      <section id="open-source" tabIndex={-1} className="section">
        <div className="frame project-grid">
          <div className="source-block">
            <CodeXml size={26} aria-hidden="true" />
            <h2>Building in the open.</h2>
            <p>
              LEADORA is being developed toward a free, open-source core. Browse
              the current foundation, report bugs, or discuss changes in GitHub
              issues. The proposed AGPL-3.0 license is pending owner
              confirmation.
            </p>
            <ActionLink variant="secondary" href={repository}>
              Visit the repository <ArrowUpRight size={16} aria-hidden="true" />
            </ActionLink>
          </div>
          <Panel className="docs-block">
            <BookOpen size={26} aria-hidden="true" />
            <h2>Project documentation</h2>
            <p>
              Read the blueprint, development roadmap, security requirements,
              and Phase 01 verification report.
            </p>
            <ActionLink variant="secondary" href="/docs/">
              Browse documentation <ArrowRight size={16} aria-hidden="true" />
            </ActionLink>
          </Panel>
        </div>
      </section>

      <section id="faq" className="section faq">
        <div className="frame faq-grid">
          <div className="section-intro">
            <h2>Frequently asked questions</h2>
          </div>
          <div>
            {questions.map(({ question, answer }) => (
              <Disclosure
                className="faq-item"
                key={question}
                label={
                  <>
                    <span>{question}</span>
                    <Plus size={19} aria-hidden="true" />
                  </>
                }
              >
                <p>{answer}</p>
              </Disclosure>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
