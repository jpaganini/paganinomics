import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts, formatDate } from "@/lib/content";
export const dynamicParams = false;
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = await getPost((await params).slug);
  return p
    ? {
        title: p.title,
        description: p.description,
        alternates: { canonical: `/blog/${p.slug}` },
        openGraph: {
          type: "article",
          title: p.title,
          description: p.description,
          publishedTime: p.date,
        },
      }
    : {};
}
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  return (
    <article className="container article-shell">
      <Link className="article-back" href="/blog">
        Back to the notebook
      </Link>
      <div className="page-intro">
        <p className="eyebrow">The notebook</p>
        <h1>{p.title}</h1>
        <p className="page-description">{p.description}</p>
        <time className="article-date" dateTime={p.date}>
          {formatDate(p.date)}
        </time>
      </div>
      <div className="post-tags">
        {p.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <div
        className="article-body"
        dangerouslySetInnerHTML={{ __html: p.html! }}
      />
    </article>
  );
}
