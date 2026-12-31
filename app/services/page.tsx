import Link from "next/link";
import {
  Bot,
  Bug,
  ChartColumn,
  Cloud,
  FileText,
  Gamepad2,
  Gauge,
  GraduationCap,
  MessageCircle,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  PenTool,
  Plug,
  ReceiptText,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import ContactBand from "@/components/ContactBand";
import Faq from "@/components/Faq";
import { pageMeta } from "@/lib/seo";
import { serviceGroups } from "@/lib/site";

export const metadata = pageMeta({
  title: "Software Services: Apps, AI and Cloud",
  description:
    "Websites, mobile apps, business software, online stores, AI tools, cloud, design, testing and support, for companies and colleges in any country.",
  path: "/services",
});

const icons: Record<string, LucideIcon> = {
  "Web & App Development": MonitorSmartphone,
  "Custom Business Software": ReceiptText,
  "Online Stores": ShoppingCart,
  "Game Development": Gamepad2,
  "UI/UX Design": PenTool,
  "Website Redesign": Palette,
  "First Version for Startups": Rocket,
  "System Design": Workflow,
  "AI & Automation": Bot,
  "AI Chatbots": MessagesSquare,
  "Document Processing": FileText,
  "Dashboards & Reports": ChartColumn,
  "Cloud Management": Cloud,
  "Software Integration": Plug,
  "WhatsApp Automation": MessageCircle,
  "Maintenance & Support": Wrench,
  "Software Testing": Bug,
  "Security Checks": ShieldCheck,
  "SEO & Website Speed": Gauge,
  "Training & Workshops": GraduationCap,
};

const questions = [
  {
    question: "How do I start a project?",
    answer:
      "Send us a message saying what you need and what problem it should solve. We will reply with questions or suggest a call.",
  },
  {
    question: "Do you work with clients outside India?",
    answer: "Yes. We are in Chennai, India, and can work with you online from any country, by email and video call.",
  },
  {
    question: "Can you build both a website and a mobile app?",
    answer: "Yes. We build websites, web apps and mobile apps, and can connect them to the same system.",
  },
  {
    question: "Can you work with software we already have?",
    answer:
      "Often, yes. We first check how your current system shares its data, then tell you what is possible.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="container hero">
        <h1>What we can do for you</h1>
        <p className="lead">
          Tell us the problem. We design the software, build it and put it into use.
        </p>
        <Link href="/contact" className="button">Tell us your problem</Link>
        {serviceGroups.map((group) => (
          <div key={group.title} className="serviceGroup">
            <h2>{group.title}</h2>
            <ul className="serviceCards">
              {group.services.map((service) => {
                const Icon = icons[service.name];
                return (
                  <li key={service.name}>
                    <Link href={`/contact?item=${encodeURIComponent(service.name)}`}>
                      <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
                      <h3>{service.name}</h3>
                      <span>{service.summary}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p>
              <Link href={`/services/${group.slug}`} className="textLink">
                {`${group.title}: what you get`}
              </Link>
            </p>
          </div>
        ))}
      </section>

      <section className="section sectionTint">
        <div className="container centered">
          <div className="sectionHead">
            <h2>How a project works</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>You tell us the problem</h3>
              <p>A short message is enough. You don&apos;t need a technical document.</p>
            </li>
            <li>
              <h3>We agree on the plan</h3>
              <p>What will be built, what it costs and when each part is delivered.</p>
            </li>
            <li>
              <h3>We build and hand over</h3>
              <p>You get the working software, its documentation and support options.</p>
            </li>
          </ol>
        </div>
      </section>

      <Faq items={questions} />
      <ContactBand title="Have something in mind?" />
    </>
  );
}
