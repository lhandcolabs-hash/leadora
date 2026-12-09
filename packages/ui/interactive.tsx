"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Button, Disclosure } from "./components";

export function Dialog({
  trigger,
  title,
  children,
}: {
  trigger: string;
  title: string;
  children: ReactNode;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLSpanElement>(null);

  return (
    <>
      <span ref={opener}>
        <Button variant="secondary" onClick={() => dialog.current?.showModal()}>
          {trigger}
        </Button>
      </span>
      <dialog
        ref={dialog}
        aria-labelledby={id}
        className="ui-dialog"
        onClose={() => opener.current?.querySelector("button")?.focus()}
      >
        <h2 id={id}>{title}</h2>
        {children}
        <form method="dialog">
          <Button type="submit" variant="secondary">
            Close
          </Button>
        </form>
      </dialog>
    </>
  );
}

export function Tooltip({
  id,
  label,
  description,
}: {
  id: string;
  label: string;
  description: string;
}) {
  const [dismissed, setDismissed] = useState(false);
  const wrapper = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // A pointer can open the tooltip while keyboard focus is elsewhere.
    function dismiss(event: globalThis.KeyboardEvent) {
      if (
        event.key === "Escape" &&
        wrapper.current?.matches(":hover, :focus-within")
      ) {
        setDismissed(true);
      }
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, []);

  return (
    <span
      ref={wrapper}
      className="ui-tooltip"
      data-dismissed={dismissed || undefined}
      onFocus={() => setDismissed(false)}
      onPointerEnter={() => setDismissed(false)}
    >
      <Button aria-label={label} aria-describedby={id} variant="quiet">
        {label}
      </Button>
      <span id={id} role="tooltip">
        {description}
      </span>
    </span>
  );
}

// This disclosure contains ordinary links and uses normal Tab navigation.
export function Dropdown({
  label,
  children,
  className = "ui-dropdown",
}: {
  label: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Disclosure
      label={label}
      className={className}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        const target = event.target;
        const link = target instanceof Element ? target.closest("a") : null;
        if (!link) return;
        const details = event.currentTarget;
        details.open = false;
        if (
          link.origin === location.origin &&
          link.pathname === location.pathname &&
          link.hash
        ) {
          document
            .getElementById(link.hash.slice(1))
            ?.focus({ preventScroll: true });
        }
      }}
    >
      <div>{children}</div>
    </Disclosure>
  );
}

export function Tabs({
  label,
  items,
}: {
  label: string;
  items: readonly [
    { label: string; content: ReactNode },
    ...{ label: string; content: ReactNode }[],
  ];
}) {
  const id = useId();
  const [active, setActive] = useState(0);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Record<string, number> = {
      ArrowRight: (index + 1) % items.length,
      ArrowLeft: (index + items.length - 1) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    const next = destinations[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    setActive(next);
    const buttons =
      event.currentTarget.parentElement?.querySelectorAll("button");
    buttons?.item(next)?.focus();
  }

  return (
    <div className="ui-tabs">
      <div role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <Button
            variant="quiet"
            key={index}
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => move(event, index)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={index}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={active !== index}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
