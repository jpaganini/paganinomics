import { recommendations } from "@/lib/content";
import { PageIntro, EmptyState, Quote } from "@/components/Content";
export const metadata = {
  title: "Recommendations",
  description: "Perspectives from colleagues and collaborators.",
  alternates: { canonical: "/recommendations" },
};
export default function Recommendations() {
  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="The people behind the work"
        title="Better work, together."
        description="Perspectives from colleagues, collaborators, and the people with whom I have shared the work."
      />
      {recommendations.length ? (
        <div>
          {recommendations.map((r) => (
            <Quote key={r.id} recommendation={r} />
          ))}
        </div>
      ) : (
        <EmptyState title="A space for colleagues’ perspectives.">
          Recommendations will be added here with the contributor’s permission,
          attribution, and the context of our collaboration.
        </EmptyState>
      )}
    </div>
  );
}
