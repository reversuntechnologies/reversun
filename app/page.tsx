import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/site";

const title = "Reversun | Software for Colleges and Companies Worldwide";

export const metadata: Metadata = {
  ...pageMeta({
    title,
    description:
      "Reversun makes PRESENZA, a 1-minute attendance app, and QuanBit, a quantum computing lab, for colleges in any country. We also make websites, apps and AI tools.",
    path: "",
  }),
  title: { absolute: title },
};

// The home page shows only these four; the Services page lists all of them.
const mainServices = ["Web & App Development", "AI & Automation", "Cloud Management", "System Design"];

const products = [
  {
    id: "presenza",
    href: "/product/presenza",
    name: "PRESENZA",
    logo: "/products/presenza-mark.png",
    text: "Take class attendance in about 1 minute, using only phones.",
  },
  {
    id: "quanbit",
    href: "/product/quanbit",
    name: "QuanBit",
    logo: "/products/quanbit-logo.png",
    text: "Learn quantum computing by building and running real circuits.",
  },
  {
    id: "tokenbudget",
    href: "/product#tokenbudget",
    name: "Token Budget",
    logo: "/products/tokenbudget-logo.png",
    text: "Play a free AI party game where the shortest question wins.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="container hero">
        <h1>Real problems. Simple software.</h1>
        <p className="lead">
          We are a software company in Chennai, India, open to colleges and companies in any
          country. We make three products of our own, and build websites, apps and AI tools for you.
        </p>
        <div className="buttonRow">
          <Link href="/product" className="button">See our products</Link>
          <Link href="/contact" className="textLink">Talk to us</Link>
        </div>
        <ul className="productCards">
          {products.map((product) => (
            <li key={product.id}>
              <Link href={product.href} className={`productCard ${product.id}`}>
                <Image src={product.logo} alt="" width={112} height={112} loading="eager" />
                <strong>{product.name}</strong>
                <span>{product.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container centered">
          <div className="sectionHead">
            <h2>What we can build for you</h2>
          </div>
          <ul className="serviceList">
            {services.filter((service) => mainServices.includes(service.name)).map((service) => (
              <li key={service.name}>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
              </li>
            ))}
          </ul>
          <Link href="/services" className="button">See all our services</Link>
        </div>
      </section>

      <ContactBand title="Have a problem? Let's solve it." />
    </>
  );
}
