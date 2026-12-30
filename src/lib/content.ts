import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import profileData from "../../content/profile.json";
import researchData from "../../content/research.json";
import publicationData from "../../content/publications.json";
import softwareData from "../../content/software.json";
import teachingData from "../../content/teaching.json";
import communicationData from "../../content/communication.json";
import recommendationData from "../../content/recommendations.json";

export type Link = {
  label: string;
  url: string;
  icon?: "paper" | "code" | "video";
};
export type Entry = {
  id: string;
  title: string;
  description: string;
  logo?: string;
  role?: string;
  year?: number;
  links?: Link[];
  featured?: boolean;
};
export type Publication = {
  id: string;
  title: string;
  authors: string;
  authorNote?: string;
  summary?: string;
  videoUrl?: string;
  note?: string;
  year: number;
  venue: string;
  status: "published" | "preprint";
  links?: Link[];
  featured?: boolean;
};
export type Recommendation = {
  id: string;
  quote: string;
  name: string;
  role: string;
  affiliation: string;
  relationship: string;
  approved: boolean;
  featured?: boolean;
};
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  html?: string;
};
type ProfileDetail = { title: string; detail: string };
export type Profile = {
  background?: ProfileDetail[];
  skills?: ProfileDetail[];
  awards?: ProfileDetail[];
  name: string;
  initials: string;
  discipline: string;
  introduction: string;
  bio: string;
  role: string;
  affiliation: string;
  portrait: string;
  cv: string;
  email: string;
  links: Link[];
};
export const profile = profileData as Profile;
export const research = researchData as Entry[];
export const publications = (publicationData as Publication[]).toSorted(
  (a, b) => b.year - a.year || a.title.localeCompare(b.title),
);
export const software = softwareData as Entry[];
export const teaching = teachingData as Entry[];
export const communication = communicationData as Entry[];
export const recommendations = (recommendationData as Recommendation[]).filter(
  (r) => r.approved,
);
export const sections = {
  research: {
    label: "Research",
    eyebrow: "Questions worth exploring",
    title: "Following the questions.",
    description:
      "Research themes, ongoing projects, and the ideas that connect them.",
    empty: "Research projects are being gathered.",
    detail:
      "This section will bring together research questions, contributions, and links to the resulting papers, code, and data.",
    entries: research,
  },
  software: {
    label: "Software",
    eyebrow: "Built to be useful",
    title: "Ideas, put into practice.",
    description:
      "Tools, workflows, and code that turn scientific questions into something you can use.",
    empty: "The software collection is taking shape.",
    detail:
      "Tools and workflows will appear here with their purpose, my contribution, and links to code and documentation.",
    entries: software,
  },
  teaching: {
    label: "Teaching",
    eyebrow: "Knowledge, shared",
    title: "Learning goes both ways.",
    description:
      "Courses, workshops, supervision, and resources for learning together.",
    empty: "Teaching resources are being collected.",
    detail:
      "This space will bring together courses, workshops, supervision, and openly available learning materials.",
    entries: teaching,
  },
  "science-communication": {
    label: "Science communication",
    eyebrow: "Beyond the paper",
    title: "Science in conversation.",
    description:
      "Making room for scientific ideas beyond specialist audiences.",
    empty: "Outreach activities are being gathered.",
    detail:
      "Public talks, webinars, interviews, and outreach resources will be collected here.",
    entries: communication,
  },
};
export type SectionKey = keyof typeof sections;
export async function getPosts(): Promise<Post[]> {
  const directory = path.join(process.cwd(), "content/blog");
  const names = await fs.readdir(directory);
  const posts = await Promise.all(
    names
      .filter((n) => n.endsWith(".md"))
      .map(async (name) => {
        const { data } = matter(
          await fs.readFile(path.join(directory, name), "utf8"),
        );
        if (data.draft !== false) return null;
        return {
          slug: name.slice(0, -3),
          title: data.title,
          description: data.description,
          date: data.date,
          tags: data.tags ?? [],
        } as Post;
      }),
  );
  return posts
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}
export async function getPost(slug: string): Promise<Post | null> {
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) return null;
  const { content } = matter(
    await fs.readFile(
      path.join(process.cwd(), "content/blog", `${slug}.md`),
      "utf8",
    ),
  );
  const html = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSanitize)
    .use(rehypeStringify)
    .process(content);
  return { ...post, html: String(html) };
}
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
