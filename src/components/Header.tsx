"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import styles from "./Header.module.css";
const primary = [
  ["/", "Welcome"],
  ["/research", "Research"],
  ["/publications", "Publications"],
  ["/software", "Software"],
  ["/teaching", "Teaching"],
];
const extra = [
  ["/science-communication", "Science communication"],
  ["/recommendations", "Recommendations"],
  ["/blog", "Blog"],
];
export default function Header({
  name,
  discipline,
  initials,
}: {
  name: string;
  discipline: string;
  initials: string;
}) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [more, setMore] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function close(event: MouseEvent) {
      if (!moreRef.current?.contains(event.target as Node)) setMore(false);
    }
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  const active = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  function item([href, label]: string[]) {
    return (
      <Link
        key={href}
        href={href}
        aria-current={active(href) ? "page" : undefined}
        onClick={() => {
          setMobile(false);
          setMore(false);
        }}
      >
        {label}
      </Link>
    );
  }
  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link
          href="/"
          className={styles.identity}
          aria-label={`${name}, welcome`}
        >
          <span className={styles.monogram}>
            {initials.toLowerCase()}
            <span>.</span>
          </span>
          <span className={styles.name}>
            {name}
            <span>{discipline}</span>
          </span>
        </Link>
        <button
          ref={mobileButton}
          className={styles.mobileToggle}
          aria-expanded={mobile}
          aria-controls="main-navigation"
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? "Close" : "Menu"}
          <span aria-hidden="true">{mobile ? "×" : "☰"}</span>
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`${styles.nav} ${mobile ? styles.open : ""}`}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setMobile(false);
              setMore(false);
              mobileButton.current?.focus();
            }
          }}
        >
          {primary.map(item)}
          <div
            ref={moreRef}
            className={styles.more}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.stopPropagation();
                setMore(false);
                moreButton.current?.focus();
              }
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setMore(false);
            }}
          >
            <button
              ref={moreButton}
              aria-expanded={more}
              aria-controls="more-navigation"
              className={
                extra.some(([h]) => active(h)) ? styles.moreActive : ""
              }
              onClick={() => setMore(!more)}
            >
              More <span aria-hidden="true">⌄</span>
            </button>
            <div
              id="more-navigation"
              className={`${styles.dropdown} ${more ? styles.visible : ""}`}
            >
              {extra.map(item)}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
