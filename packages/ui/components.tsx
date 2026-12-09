import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "quiet";

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ComponentPropsWithoutRef<"button"> & { variant?: ButtonVariant }) {
  return (
    <button
      type={type}
      className={`ui-button ui-${variant} ${className}`}
      {...props}
    />
  );
}

export function ActionLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentPropsWithoutRef<"a"> & { variant?: ButtonVariant }) {
  return <a className={`ui-button ui-${variant} ${className}`} {...props} />;
}

export function Panel({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return <div className={`ui-panel ${className}`} {...props} />;
}

export function Badge({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"span">) {
  return <span className={`ui-badge ${className}`} {...props} />;
}

export function Field({
  id,
  label,
  hint,
  error,
  ...props
}: Omit<
  ComponentPropsWithoutRef<"input">,
  "id" | "aria-invalid" | "aria-describedby"
> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}) {
  const description = [hint && `${id}-hint`, error && `${id}-error`]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="ui-field">
      <label htmlFor={id}>{label}</label>
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={description || undefined}
      />
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {error && (
        <small className="ui-error" id={`${id}-error`}>
          {error}
        </small>
      )}
    </div>
  );
}

export function Disclosure({
  label,
  children,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"details"> & { label: ReactNode }) {
  return (
    <details className={className} {...props}>
      <summary>{label}</summary>
      {children}
    </details>
  );
}

export function SiteNav({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return <nav aria-label={label}>{children}</nav>;
}

export function Skeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" className="ui-skeleton">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" />
    </div>
  );
}

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Panel className="ui-state">
      <strong>{title}</strong>
      <div>{children}</div>
    </Panel>
  );
}

export function ErrorState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="ui-panel ui-state ui-error" role="alert">
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}

export function Notification({ children }: { children: ReactNode }) {
  return (
    <div className="ui-panel ui-notification" role="status">
      {children}
    </div>
  );
}

export function DataTable({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}) {
  return (
    <div
      className="ui-table-wrap"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table>
        <caption>{caption}</caption>
        {children}
      </table>
    </div>
  );
}
