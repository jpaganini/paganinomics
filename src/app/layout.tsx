import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { profile } from "@/lib/content";
import { isPublished, siteUrl } from "@/lib/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Julian Paganini · Bioinformatics",
    template: "%s · Julian Paganini",
  },
  description:
    "Research, software, teaching, and ideas at the intersection of biology, data, and code.",
  robots: { index: isPublished, follow: isPublished },
  openGraph: {
    type: "website",
    siteName: "Julian Paganini",
    title: "Julian Paganini · Bioinformatics",
    description: "Biology, explored through data & code.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Julian Paganini · Biology, data & code",
      },
    ],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header
          name={profile.name}
          discipline={profile.discipline}
          initials={profile.initials}
        />
        {!isPublished && (
          <div className="draft-banner">
            <div className="container">
              <span className="draft-label">Working draft</span>
              <span>
                A personal website taking shape. Content will be added in the
                next iterations.
              </span>
            </div>
          </div>
        )}
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="footer">
          <div className="container footer-top">
            <div>
              <Link className="footer-name" href="/">
                {profile.name}
                <span>.</span>
              </Link>
              <p>Biology. Data. A little curiosity.</p>
            </div>
            <div className="footer-links">
              <Link href="/research">Research</Link>
              <Link href="/software">Software</Link>
              <Link href="/blog">Notebook</Link>
              {profile.email && (
                <a href={`mailto:${profile.email}`}>Get in touch</a>
              )}
              {profile.cv && (
                <a href={profile.cv} download>
                  Download CV
                </a>
              )}
              {profile.links.map((link) => (
                <a key={link.url} href={link.url}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="container footer-bottom">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span>Always a work in progress.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
