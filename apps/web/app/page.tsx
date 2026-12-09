import Image from "next/image";
import logo from "../../../assets/leadora-logo.png";

const notes = [
  {
    title: "Public web shell",
    meta: "Next.js · React",
    detail:
      "This page is exported as static HTML. The logo, fonts and styles ship with the site.",
  },
  {
    title: "Local health endpoint",
    meta: "Hono · Workers",
    detail:
      "GET /api/health on the local Worker checks its configuration and returns its liveness. It runs independently of this page.",
  },
  {
    title: "Foundation checks",
    meta: "Vitest · Playwright",
    detail:
      "The project includes checks for the API contract, static page, keyboard navigation and accessibility. Run them locally from the repository.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="frame header-inner">
          <a href="#main" aria-label="LEADORA home" className="brand">
            <Image src={logo} alt="LEADORA" priority />
          </a>
          <nav aria-label="Main navigation">
            <a href="#foundation">Foundation</a>
            <a href="#notes">
              Build notes <span aria-hidden="true">↓</span>
            </a>
          </nav>
        </div>
      </header>
      <main id="main" className="frame">
        <section id="foundation" className="hero" aria-labelledby="headline">
          <div className="intro">
            <p className="eyebrow">
              <span className="rule" /> Project foundation
            </p>
            <h1 id="headline">
              Discover. Qualify.
              <br />
              <span>Connect. Grow.</span>
            </h1>
            <p className="summary">
              LEADORA is a business lead intelligence project by LH &amp; Co.
              Labs. This first build lays the groundwork for discovery,
              qualification and outreach.
            </p>
            <a className="cta" href="#notes">
              Explore the foundation <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="art" aria-hidden="true">
            <div className="drawing">
              <i className="plate base" />
              <i className="plate middle" />
              <div className="plate top">
                <Image src={logo} alt="" />
              </div>
            </div>
            <div className="caption">
              <span>LEADORA / FOUNDATION</span>
            </div>
          </div>
        </section>
        <section className="notes" id="notes" aria-labelledby="notes-heading">
          <div className="notes-title">
            <p className="eyebrow">
              <span className="rule" /> Phase 01
            </p>
            <h2 id="notes-heading">Build notes</h2>
          </div>
          <div className="note-list">
            {notes.map((note) => (
              <details key={note.title}>
                <summary>
                  <span>{note.title}</span>
                  <small>{note.meta}</small>
                  <span className="expand" aria-hidden="true" />
                </summary>
                <p>{note.detail}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="frame footer-inner">
          <b>LEADORA</b>
          <span>The Product Of LH &amp; Co. Labs</span>
        </div>
      </footer>
    </>
  );
}
