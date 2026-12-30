import Image from "next/image";
import Link from "next/link";
import type {
  Entry,
  Link as ContentLink,
  Publication,
  Recommendation,
} from "@/lib/content";
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
    </div>
  );
}
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="empty-state">
      <span className="empty-symbol" aria-hidden="true">
        ✳
      </span>
      <div>
        <p className="eyebrow">A collection in progress</p>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
    </div>
  );
}
export function ResourceIcon({
  kind = "code",
}: {
  kind?: "paper" | "code" | "video";
}) {
  return (
    <svg
      className="resource-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "video" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="4" />
          <path d="m10 9 5 3-5 3Z" />
        </>
      ) : kind === "paper" ? (
        <>
          <path d="M14 3H5v18h14V8Z" />
          <path d="M14 3v5h5M8 12h8M8 16h6" />
        </>
      ) : (
        <>
          <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />
        </>
      )}
    </svg>
  );
}
export function ResourceLinks({ links = [] }: { links?: ContentLink[] }) {
  return links.length ? (
    <div className="resource-links">
      {links.map((link) => (
        <a key={link.url} href={link.url}>
          <ResourceIcon kind={link.icon} />
          {link.label}
        </a>
      ))}
    </div>
  ) : null;
}
export function EntryCard({ entry }: { entry: Entry }) {
  return (
    <article className="entry-card">
      {entry.logo ? (
        <Image
          className="software-logo"
          src={entry.logo}
          alt={`${entry.title} logo`}
          width={280}
          height={110}
        />
      ) : entry.links?.some((link) => link.icon === "code") ? (
        <span className="software-symbol">
          <ResourceIcon />
        </span>
      ) : null}
      {entry.year && <p className="eyebrow">{entry.year}</p>}
      <h2>{entry.title}</h2>
      <p>{entry.description}</p>
      {entry.role && (
        <p className="entry-role">My contribution: {entry.role}</p>
      )}
      <ResourceLinks links={entry.links} />
    </article>
  );
}
export function PublicationItem({
  publication: p,
}: {
  publication: Publication;
}) {
  return (
    <article className="publication" id={p.id}>
      <div className="publication-year">{p.year}</div>
      <div>
        <span className="tag">
          {p.status === "preprint" ? "Preprint" : "Published"}
        </span>
        <h2>{p.title}</h2>
        <p>{p.authors}</p>
        {p.authorNote && <p className="publication-note">{p.authorNote}</p>}
        <p className="venue">{p.venue}</p>
        {p.note && <p className="publication-note">{p.note}</p>}
        {p.summary && (
          <div className="paper-summary">
            <h3>In plain language</h3>
            <p>{p.summary}</p>
          </div>
        )}
        <ResourceLinks links={p.links} />
        <div className="paper-video">
          {p.videoUrl ? (
            <a href={p.videoUrl}>
              <ResourceIcon kind="video" />
              Watch my explanation on YouTube
            </a>
          ) : (
            <span>
              <ResourceIcon kind="video" />
              My video explanation <span className="tag">Coming soon</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
export function Quote({
  recommendation: r,
}: {
  recommendation: Recommendation;
}) {
  return (
    <figure className="quote-card">
      <span className="quote-mark" aria-hidden="true">
        “
      </span>
      <blockquote>{r.quote}</blockquote>
      <figcaption>
        <strong>{r.name}</strong>
        <span>
          {r.role}
          {r.affiliation ? ` · ${r.affiliation}` : ""}
        </span>
        <span>{r.relationship}</span>
      </figcaption>
    </figure>
  );
}
export function SectionLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
    </Link>
  );
}
