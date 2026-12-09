# Design system baseline
Use assets/leadora-logo.png exactly as supplied by owner. Original PNG has a white background; do not redraw or claim it is transparent. Separate dark-mode/icon variants need owner review. Brand colors locked: Midnight Burgundy #351016, Crimson #A52E36, Coral Red #E25454, Warm Coral #FF806A, Soft Peach #FFB29D, Blush #FFE5DE. Outfit headings, Inter body, self-hosted licensed fonts where feasible. Premium B2B SaaS, restrained visual effects, consistent semantic tokens for light/dark, no generic purple gradients, no emoji icons, use Lucide. Contrast WCAG 2.2 AA target; focus, keyboard, screen reader, reduced motion, 320–1920px and zoom/reflow tests. Dense tables with mobile alternative, accessible filters, skeleton only during loading, clear errors/empty/partial states. Sidebar collapsible: Workspace (Overview, Discovery, All Leads, Map, Saved Searches, History); Intelligence (Audit, Contacts, Verification, Scoring, Service Matching); Sales (Outreach, CRM, Follow-ups, Analytics); Tools (Import, Export, Integrations); System (Business Profile, Settings, Privacy/Security, Docs, GitHub, Help). Admin separate protected route. Public pages: home, features, docs, login, privacy, terms, acceptable use, cookies as applicable, sources/attribution, license, security, third-party notices, deletion, support, 404. Public SEO/meta/OG/favicon/sitemap/robots; private routes excluded from indexing (not a security boundary). UI UX Pro Max skill: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill — inspect and pin reviewed version before installing; design recommendations must not override brand. Save generated design system for owner review before building pages. No paid assets.

## Phase 02 public design system

The public site pairs a warm neutral canvas with burgundy typography and a wine-colored workspace concept. The product preview uses the planned workflow as its content. It uses no example leads, numbers or simulated actions.

UI UX Pro Max 2.15.0 returned **Product Demo + Features**, **Flat Design**, density 4, motion 2 and variance 4. Adopt the typography-led hierarchy, flat feature surfaces, local SVG icons, shallow navigation and static concept preview. Apply the approved brand and fonts in place of the suggested blue/green palette and Poppins/Open Sans. Use CSS transitions with no route delay. The upstream generated recommendation stays in the task workspace as review evidence.

| Role | Light | Dark |
| --- | --- | --- |
| Canvas / surface | #fff9f5 / #ffffff | #1d1115 / #29191e |
| Section tint / accent surface | #f9eee8 / #ffe5de | #23161a / #3c2027 |
| Text / muted text | #351016 / #655054 | #fff3ed / #d1b8bc |
| Accent / focus | #a52e36 / #a52e36 | #ffb29d / #ffb29d |
| Border / control boundary | #e9d9d2 / #a98585 | #50353d / #a78389 |
| Primary action / text | #a52e36 / #ffffff | #ffb29d / #351016 |
| Primary hover | #82232c | #ffe5de |
| Error / error surface | #a52e36 / #ffe5de | #ffb29d / #3c2027 |

- Outfit for headings and Inter for body, self-hosted. Hero 40–77px, section headings 34–56px, subordinate headings 20–24px, body 16px, labels 12–14px. Hero line height 0.98, headings 1.08–1.2, body 1.6.
- Spacing uses a 4px base with 8, 12, 16, 24, 32, 48, 64 and 96px steps. Page width caps at 1200px with 16–40px gutters. Below 640px use one feature column, at 640px use two, at 900px use three. Use a split hero at 900px and desktop navigation at 1024px.
- Buttons and fields have a 44px minimum block size. Icons are 16–24px, use Lucide’s consistent outline, and receive a visible label or accessible name where interactive. Radii are 6px for compact controls, 10px for panels, 18px for the concept frame, and full rounding for pills.
- Flat cards use a border or divider. Use a single low shadow for raised overlays and the concept frame. Supplemental preview colors remain fixed inside the wine frame.
- Use a 160ms ease-out transition for color and a 320ms ease-out entry for the hero artwork. Reduced motion disables both and smooth anchor scrolling. Use 3px focus outlines, labeled inputs, disabled state, native disclosure/dialog behavior and text alongside status color. Place persistent help in predictable locations.
- Compose pages with a skip link, header, one main landmark, sequential headings and footer. Keep cards readable at 320px, permit taps and visible keyboard focus, and keep body copy within a comfortable measure. Tables retain their semantic headings and a named scroll region for narrow screens.
- Avoid decorative controls, fake social proof, counts and leads, modal-only site navigation, excessive shadows, continuous animation, and alternate styling foundations.

## Website-specific branding polish

The navbar and footer display the owner-supplied website lockup directly on the theme surface. The dark theme uses the white wordmark and attribution. The light theme uses Midnight Burgundy (#351016) lettering with the same alpha mask and full-color monogram. Both use losslessly encoded 584 × 156 PNGs, downsampled from the 1460 × 390 nontransparent bounds of the 2000 × 2000 source. CSS follows the site's explicit theme selection or the system preference. The home link retains its accessible name and keyboard focus outline. Keep the pixel-identical website source copy with identifying metadata removed in `assets/website/LEADORA Primary Logo.png` and the separate official identity in `assets/leadora-logo.png`.

The polish retains the static headline and self-hosted fonts. Navigation keeps at least an 8px gap between adjacent controls, compact mobile CTAs share a width, and fine horizontal rules separate the preview's workflow steps. Pointer feedback respects reduced motion. Tooltip descriptions must remain reachable by pointer and dismiss with Escape even when focus is elsewhere.
