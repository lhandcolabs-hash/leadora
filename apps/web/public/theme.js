/* global localStorage, document, window */
(() => {
  const key = "leadora-theme";
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const apply = (value) => {
    if (value === "light" || value === "dark") root.dataset.theme = value;
    else delete root.dataset.theme;
  };
  try {
    apply(localStorage.getItem(key));
  } catch {
    // CSS follows the system preference when storage is unavailable.
  }

  document.addEventListener(
    "DOMContentLoaded",
    () => {
      const button = document.querySelector(".theme-switch");
      const dark = () =>
        root.dataset.theme ? root.dataset.theme === "dark" : media.matches;
      const sync = () => button?.setAttribute("aria-pressed", String(dark()));
      sync();
      button?.addEventListener("click", () => {
        const next = dark() ? "light" : "dark";
        apply(next);
        sync();
        try {
          localStorage.setItem(key, next);
        } catch {
          // The selection still works on the current page.
        }
      });
      media.addEventListener("change", sync);
      window.addEventListener("storage", (event) => {
        if (event.key !== key && event.key !== null) return;
        apply(event.newValue);
        sync();
      });

      const menu = document.querySelector(".mobile-menu");
      menu?.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !menu.open) return;
        menu.open = false;
        menu.querySelector("summary")?.focus();
      });
      menu?.addEventListener("click", (event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        const link = event.target.closest?.("a");
        if (!link) return;
        menu.open = false;
        const here = window.location;
        if (
          link.origin === here.origin &&
          link.pathname === here.pathname &&
          link.hash
        ) {
          document
            .getElementById(link.hash.slice(1))
            ?.focus({ preventScroll: true });
        }
      });
    },
    { once: true },
  );
})();
