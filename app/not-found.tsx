import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container pageHead" style={{ paddingBottom: 96 }}>
      <h1>This page doesn&apos;t exist</h1>
      <p className="lead">The link may be old, or the address may have a typing mistake.</p>
      <div className="buttonRow">
        <Link href="/" className="button">Go to the home page</Link>
        <Link href="/product" className="textLink">See our products</Link>
      </div>
    </div>
  );
}
