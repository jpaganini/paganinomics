import { publications } from "@/lib/content";
import { PageIntro, EmptyState, PublicationItem } from "@/components/Content";
export const metadata = {
  title: "Publications",
  description: "Papers and preprints by Julian Paganini.",
  alternates: { canonical: "/publications" },
};
export default function Publications() {
  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="The written record"
        title="Research, in print."
        description="Papers and preprints, with links to articles, code, and data where available."
      />
      {publications.length ? (
        <div>
          {publications.map((p) => (
            <PublicationItem key={p.id} publication={p} />
          ))}
        </div>
      ) : (
        <EmptyState title="The publication list is being assembled.">
          Papers and preprints will be listed here by year, with their
          publication details and links to associated resources.
        </EmptyState>
      )}
    </div>
  );
}
