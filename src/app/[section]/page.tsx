import { notFound } from "next/navigation";
import { sections, type SectionKey } from "@/lib/content";
import { PageIntro, EmptyState, EntryCard } from "@/components/Content";
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}
function resolve(section: string) {
  return Object.hasOwn(sections, section)
    ? sections[section as SectionKey]
    : null;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const section = resolve((await params).section);
  return section
    ? {
        title: section.label,
        description: section.description,
        alternates: { canonical: `/${(await params).section}` },
      }
    : {};
}
export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const section = resolve((await params).section);
  if (!section) notFound();
  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />
      {section.entries.length ? (
        <div className="content-grid">
          {section.entries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      ) : (
        <EmptyState title={section.empty}>{section.detail}</EmptyState>
      )}
    </div>
  );
}
