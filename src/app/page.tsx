import Link from "next/link";
import Image from "next/image";
import Network from "@/components/Network";
import { Quote, ResourceLinks } from "@/components/Content";
import {
  profile,
  publications,
  recommendations,
  research,
  software,
  getPosts,
  formatDate,
} from "@/lib/content";
import styles from "./page.module.css";
export const metadata = { alternates: { canonical: "/" } };
export default async function Home() {
  const posts = (await getPosts()).slice(0, 3);
  const selectedResearch = research.filter((x) => x.featured).slice(0, 2);
  const selectedSoftware = software.filter((x) => x.featured).slice(0, 2);
  return (
    <>
      <section
        className={`container ${styles.hero}`}
        aria-labelledby="welcome-title"
      >
        <div className={styles.heroCopy}>
          <p className="eyebrow">
            <span className={styles.shortLine} />
            Research · Code · Collaboration
          </p>
          <h1 id="welcome-title">
            {profile.introduction ===
            "Biology, explored through data & code." ? (
              <>
                Biology, explored
                <br />
                through <em>data</em>
                <br />
                &amp; code<span className={styles.period}>.</span>
              </>
            ) : (
              profile.introduction
            )}
          </h1>
          <p className={styles.heroDescription}>{profile.bio}</p>
          {profile.role && (
            <p className={styles.position}>
              {profile.role}
              {profile.affiliation && ` · ${profile.affiliation}`}
            </p>
          )}
          <div className={styles.actions}>
            <Link className="button" href="/research">
              Explore my research
            </Link>
            <Link className="button secondary" href="/software">
              Discover the software
            </Link>
          </div>
        </div>
        <div className={styles.heroArt}>
          {profile.portrait ? (
            <div className={styles.portraitFrame}>
              <Image
                src={profile.portrait}
                alt={profile.name}
                width={1530}
                height={2040}
                sizes="(max-width: 700px) 85vw, 460px"
                priority
                className={styles.portrait}
              />
            </div>
          ) : (
            <Network />
          )}
          <div className={styles.artCaption}>
            <span className={styles.captionIcon} aria-hidden="true">
              ✳
            </span>
            <div>
              <strong>Connected by curiosity</strong>
              <span>From biological questions to reproducible insight.</span>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.topicStrip}>
        <div className={`container ${styles.topics}`}>
          <span>At the intersection of</span>
          <span>Biology</span>
          <span className={styles.plus} aria-hidden="true">
            +
          </span>
          <span>Data</span>
          <span className={styles.plus} aria-hidden="true">
            +
          </span>
          <span>Open science</span>
        </div>
      </div>
      <section
        className="container section-space"
        aria-labelledby="background-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">A little background</p>
            <h2 id="background-title">
              From biotechnology to bacterial genomes.
            </h2>
          </div>
        </div>
        <div className="background-grid">
          <div>
            <h3>Education & research</h3>
            {profile.background?.map((item) => (
              <div className="background-item" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
          <div>
            <h3>Tools of the trade</h3>
            {profile.skills?.map((item) => (
              <div className="background-item" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="awards">
          <h3>Recognition for sharing science</h3>
          {profile.awards?.map((item) => (
            <p key={item.title}>
              <strong>{item.title}</strong> · {item.detail}
            </p>
          ))}
        </div>
      </section>
      <section
        className={`container section-space ${styles.work}`}
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Questions & contributions</p>
            <h2 id="work-title">A closer look at the work.</h2>
          </div>
          <p>
            Different ways to ask questions,
            <br className={styles.desktopBreak} /> build tools, and share what
            we learn.
          </p>
        </div>
        <div className={styles.workGrid}>
          <article className={styles.researchCard}>
            <div className={styles.cardIcon} aria-hidden="true">
              ◎
            </div>
            <span className="eyebrow">Research</span>
            <h3>
              Start with
              <br />a good question.
            </h3>
            <p>
              Explore research themes, projects, and the connections between
              them.
            </p>
            {selectedResearch.map((entry) => (
              <p key={entry.id} className={styles.featuredName}>
                {entry.title}
              </p>
            ))}
            <Link href="/research">Explore research</Link>
            <div className={styles.orbits} aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </article>
          <article className={styles.softwareCard}>
            <div className={styles.cardIcon} aria-hidden="true">
              {"{ }"}
            </div>
            <span className="eyebrow">Software</span>
            <h3>
              Make the work
              <br />
              work for others.
            </h3>
            <p>
              Tools and workflows designed to make scientific ideas useful and
              reproducible.
            </p>
            {selectedSoftware.map((entry) => (
              <p key={entry.id} className={styles.featuredName}>
                {entry.title}
              </p>
            ))}
            <Link href="/software">Explore software</Link>
            <div className={styles.codeDecoration} aria-hidden="true">
              <span>question</span>
              <span>explore(data)</span>
              <span>share(insight)</span>
            </div>
          </article>
        </div>
      </section>
      <section
        className={styles.publicationBand}
        aria-labelledby="publications-title"
      >
        <div className={`container ${styles.publicationInner}`}>
          <div>
            <p className="eyebrow">The written record</p>
            <h2 id="publications-title">Research, in print.</h2>
            <p>Papers and preprints, with links to the science behind them.</p>
          </div>
          <div className={styles.publicationPreview}>
            {publications.length ? (
              publications.slice(0, 2).map((p) => (
                <article key={p.id}>
                  <span className="eyebrow">
                    {p.year} · {p.status}
                  </span>
                  <h3>{p.title}</h3>
                  <ResourceLinks links={p.links} />
                </article>
              ))
            ) : (
              <div className={styles.collectionNote}>
                <span className="tag">Collection in progress</span>
                <p>The publication list is being assembled.</p>
              </div>
            )}
            <Link className="text-link" href="/publications">
              View publications
            </Link>
          </div>
        </div>
      </section>
      <section
        className="container section-space"
        aria-labelledby="beyond-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Beyond the research</p>
            <h2 id="beyond-title">Knowledge grows when shared.</h2>
          </div>
        </div>
        <div className={styles.beyondGrid}>
          <Link href="/teaching" className={styles.beyondCard}>
            <span className={styles.miniIcon} aria-hidden="true">
              ▤
            </span>
            <h3>Teaching</h3>
            <p>Learning materials, workshops, and the exchange of knowledge.</p>
            <span className="text-link">Explore teaching</span>
          </Link>
          <Link href="/science-communication" className={styles.beyondCard}>
            <span className={styles.miniIcon} aria-hidden="true">
              ◌
            </span>
            <h3>Science communication</h3>
            <p>Scientific ideas in conversation with a wider world.</p>
            <span className="text-link">Explore outreach</span>
          </Link>
          <Link href="/recommendations" className={styles.beyondCard}>
            <span className={styles.miniIcon} aria-hidden="true">
              “
            </span>
            <h3>Recommendations</h3>
            <p>Perspectives from the people behind shared work.</p>
            <span className="text-link">Read recommendations</span>
          </Link>
        </div>
        {recommendations
          .filter((r) => r.featured)
          .slice(0, 2)
          .map((r) => (
            <Quote key={r.id} recommendation={r} />
          ))}
      </section>
      <section
        className={`container ${styles.notebook}`}
        aria-labelledby="notebook-title"
      >
        <div>
          <p className="eyebrow">The notebook</p>
          <h2 id="notebook-title">
            Room for the
            <br />
            unfinished thought.
          </h2>
          <p>
            Research notes, practical lessons, and ideas worth writing down.
          </p>
          <Link className="text-link" href="/blog">
            Open the notebook
          </Link>
        </div>
        <div className={styles.notebookContent}>
          {posts.length ? (
            posts.map((post) => (
              <article key={post.slug}>
                <p className="eyebrow">{formatDate(post.date)}</p>
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.description}</p>
              </article>
            ))
          ) : (
            <>
              <span className={styles.notebookMark} aria-hidden="true">
                ✳
              </span>
              <h3>A new page awaits.</h3>
              <p>The first notes will appear here soon.</p>
            </>
          )}
        </div>
      </section>
      <section className={`container ${styles.contact}`}>
        <p className="eyebrow">Keep the conversation going</p>
        <h2>
          Good science starts
          <br />
          with a conversation.
        </h2>
        <p>
          {profile.email
            ? "For collaborations, questions, or an exchange of ideas."
            : "Contact details and professional links will be added with the next content update."}
        </p>
        {profile.email && (
          <a className="button" href={`mailto:${profile.email}`}>
            Get in touch
          </a>
        )}
        <ResourceLinks links={profile.links} />
        {profile.cv && (
          <a className="button secondary" href={profile.cv} download>
            Download CV
          </a>
        )}
      </section>
    </>
  );
}
