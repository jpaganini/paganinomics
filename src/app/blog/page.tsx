import Link from "next/link";
import { getPosts, formatDate } from "@/lib/content";
import { PageIntro, EmptyState } from "@/components/Content";
export const metadata = {
  title: "Blog",
  description:
    "Research notes, practical lessons, and ideas by Julian Paganini.",
  alternates: { canonical: "/blog" },
};
export default async function Blog() {
  const posts = await getPosts();
  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="The notebook"
        title="Thinking out loud."
        description="Research notes, practical lessons, tutorials, and the occasional unfinished thought."
      />
      {posts.length ? (
        <div className="content-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.slug}>
              <time className="eyebrow" dateTime={post.date}>
                {formatDate(post.date)}
              </time>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.description}</p>
              <div className="post-tags">
                {post.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="A new page awaits.">
          The first notes will appear here soon. This notebook is a place for
          questions, code, and lessons worth sharing.
        </EmptyState>
      )}
    </div>
  );
}
