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
export function ResourceLinks({ links = [] }: { links?: ContentLink[] }) {
  return links.length ? (
    <div className="resource-links">
      {links.map((link) => (
        <a key={link.url} href={link.url}>
          {link.label}
        </a>
      ))}
    </div>
  ) : null;
}
export function EntryCard({ entry }: { entry: Entry }) {
  return (
    <article className="entry-card">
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
    <article className="publication">
      <div className="publication-year">{p.year}</div>
      <div>
        <span className="tag">
          {p.status === "preprint" ? "Preprint" : "Published"}
        </span>
        <h2>{p.title}</h2>
        <p>{p.authors}</p>
        <p className="venue">{p.venue}</p>
        <ResourceLinks links={p.links} />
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
