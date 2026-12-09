import { ArrowDown, ArrowUpRight, Menu, Moon, Sun } from "lucide-react";
import lightLogo from "../../../../assets/website/leadora-light.png";
import darkLogo from "../../../../assets/website/leadora-dark.png";
import {
  ActionLink,
  Button,
  Disclosure,
  SiteNav,
} from "@leadora/ui/components";
import { repository } from "../content";

const siteLinks = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#workflow" },
  { label: "Open source", href: "/#open-source" },
  { label: "Documentation", href: "/docs/" },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a href="/" aria-label="LEADORA home" className="brand">
      {[lightLogo, darkLogo].map((logo) => (
        <img
          key={logo.src}
          className={logo === lightLogo ? "brand-light" : "brand-dark"}
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt="LEADORA"
          loading={footer ? "lazy" : "eager"}
          fetchPriority={footer ? undefined : "low"}
          decoding="async"
        />
      ))}
    </a>
  );
}

function Links() {
  return (
    <>
      {siteLinks.map(({ href, label }) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
      <a href={repository}>
        GitHub <ArrowUpRight aria-hidden="true" size={14} />
      </a>
    </>
  );
}

export function Header() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="frame header-inner">
          <Brand />
          <div className="desktop-nav">
            <SiteNav label="Main navigation">
              <Links />
            </SiteNav>
          </div>
          <div className="header-actions">
            <Button
              className="theme-switch"
              variant="quiet"
              aria-label="Dark theme"
              suppressHydrationWarning
            >
              <Sun className="theme-sun" aria-hidden="true" size={19} />
              <Moon className="theme-moon" aria-hidden="true" size={19} />
            </Button>
            <ActionLink className="header-cta" href="/#workflow">
              Explore workflow <ArrowDown aria-hidden="true" size={15} />
            </ActionLink>
            <Disclosure
              className="mobile-menu"
              label={
                <>
                  <Menu size={20} aria-hidden="true" />
                  <span className="sr-only">Menu</span>
                </>
              }
            >
              <SiteNav label="Mobile navigation">
                <Links />
                <ActionLink href="/#workflow">
                  Explore workflow <ArrowDown aria-hidden="true" size={15} />
                </ActionLink>
              </SiteNav>
            </Disclosure>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="frame footer-main">
        <div>
          <Brand footer />
          <p>Discover. Qualify. Connect. Grow.</p>
        </div>
        <SiteNav label="Footer navigation">
          <Links />
          <a href="/docs/#security">Report a security issue</a>
        </SiteNav>
      </div>
      <div className="frame footer-end">
        <span>A product by LH &amp; Co. Labs</span>
        <span>
          <i aria-hidden="true" /> Phase 02 · In development
        </span>
      </div>
    </footer>
  );
}
