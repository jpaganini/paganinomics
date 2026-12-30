import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container not-found">
      <p className="eyebrow">404 · A small detour</p>
      <h1>This page is still a mystery.</h1>
      <p>The address may have changed, or this page does not exist.</p>
      <Link className="button" href="/">
        Back to welcome
      </Link>
    </div>
  );
}
