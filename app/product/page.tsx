import Image from "next/image";
import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import Faq from "@/components/Faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Products: PRESENZA, QuanBit and Token Budget",
  description:
    "PRESENZA takes class attendance in about 1 minute using only phones. QuanBit teaches quantum computing in the browser. Token Budget is a free AI party game.",
  path: "/product",
});

const products = [
  {
    id: "presenza",
    name: "PRESENZA",
    logo: "/products/presenza-mark.png",
    claim: "Class attendance in about 1 minute",
    facts: [
      { big: "1 minute", small: "to mark a full class" },
      { big: "0 machines", small: "only phones are needed" },
      { big: "No internet", small: "needed while marking" },
    ],
    button: { text: "Ask for a demo", href: "/contact?item=PRESENZA" },
    link: { text: "More about PRESENZA", href: "/product/presenza" },
  },
  {
    id: "quanbit",
    name: "QuanBit",
    logo: "/products/quanbit-logo.png",
    claim: "Learn quantum computing by doing it",
    facts: [
      { big: "Drag and drop", small: "to build a circuit" },
      { big: "AI tutor", small: "gives hints when you are stuck" },
      { big: "Instant", small: "checking of practice problems" },
    ],
    button: { text: "Visit quanbit.tech", href: "https://www.quanbit.tech" },
    link: { text: "QuanBit for colleges", href: "/product/quanbit" },
  },
  {
    id: "tokenbudget",
    name: "Token Budget",
    logo: "/products/tokenbudget-logo.png",
    claim: "The AI party game where the shortest question wins",
    facts: [
      { big: "Free", small: "nothing to buy" },
      { big: "No sign-up", small: "open the link and play" },
      { big: "Any topic", small: "you choose it" },
    ],
    button: { text: "Play now", href: "https://tokenbudget.reversun.com" },
    link: { text: "How to play", href: "https://tokenbudget.reversun.com/how-to-play" },
  },
];

const questions = [
  {
    question: "Do we need to buy machines for PRESENZA?",
    answer: "No. PRESENZA runs on phones, so there are no machines or cards to install.",
  },
  {
    question: "Does PRESENZA need internet in the classroom?",
    answer:
      "Marking attendance works without internet. The teacher's phone needs a connection only to save the final list.",
  },
  {
    question: "What does PRESENZA show after marking?",
    answer:
      "The teacher sees who is present and who is absent as soon as marking ends. Students can see their own attendance and download it as a PDF.",
  },
  {
    question: "We sell college software. Can we offer PRESENZA to our customers?",
    answer:
      "Yes, we are open to partnerships with college software companies. Contact us and we will discuss how to connect it to your system.",
  },
  {
    question: "Who is QuanBit for?",
    answer:
      "Students and teachers. Simple Mode explains ideas with everyday examples, and Technical Mode shows the full mathematics. Teachers get a dashboard that shows how the class is doing.",
  },
  {
    question: "Where can I try QuanBit?",
    answer: "At quanbit.tech. Colleges can contact us about using it for a class.",
  },
  {
    question: "Is Token Budget free?",
    answer: "Yes. There is nothing to buy and no account to make. Players must be 18 or older.",
  },
];

export default function ProductPage() {
  return (
    <>
      <h1 className="visuallyHidden">Our products</h1>

      {products.map((product) => (
        <section key={product.id} id={product.id} className={`productBand ${product.id}`}>
          <div className="container productBandInner">
            <p className="productBandName">
              <Image src={product.logo} alt="" width={96} height={96} loading="eager" />
              {product.name}
            </p>
            <h2>{product.claim}</h2>
            <ul className="facts">
              {product.facts.map((fact) => (
                <li key={fact.big}>
                  <strong>{fact.big}</strong> {fact.small}
                </li>
              ))}
            </ul>
            <div className="buttonRow">
              <Link href={product.button.href} className="button">{product.button.text}</Link>
              {product.link && (
                <Link href={product.link.href} className="textLink">{product.link.text}</Link>
              )}
            </div>
          </div>
        </section>
      ))}

      <Faq items={questions} />
      <ContactBand title="See it working before you decide" />
    </>
  );
}
