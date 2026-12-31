import Link from "next/link";

// Sits directly above the footer; both are peach, so they read as one block.
export default function ContactBand({ title, href = "/contact" }: { title: string; href?: string }) {
  return (
    <section className="contactBand">
      <div className="container">
        <h2>{title}</h2>
        <Link href={href} className="button">Send us a message</Link>
      </div>
    </section>
  );
}
