import Link from "next/link";

type DataStatusTone = "live" | "fallback" | "warning";

type DataStatusPanelProps = {
  badge: string;
  title: string;
  copy: string;
  meta?: string | null;
  tone?: DataStatusTone;
  actionHref?: string;
  actionLabel?: string;
};

export function formatDataStatusTimestamp(
  timestamp: string | null | undefined,
): string | null {
  if (!timestamp) {
    return null;
  }

  const parsed = new Date(timestamp);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}

export function DataStatusPanel({
  badge,
  title,
  copy,
  meta,
  tone = "live",
  actionHref,
  actionLabel,
}: DataStatusPanelProps) {
  const className = `data-status-panel data-status-panel-${tone}`;

  return (
    <section className={className}>
      <div className="data-status-panel-copy">
        <span className="data-status-panel-badge">{badge}</span>
        <h2>{title}</h2>
        <p>{copy}</p>
        {meta ? <small>{meta}</small> : null}
      </div>
      {actionHref && actionLabel ? (
        <Link className="data-status-panel-link" href={actionHref}>
          {actionLabel}
        </Link>
      ) : null}
    </section>
  );
}
