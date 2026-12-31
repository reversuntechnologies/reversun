import { Suspense } from "react";
import { Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { pageMeta } from "@/lib/seo";
import { EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact: Ask for a Demo or a Project",
  description:
    "Colleges and companies in any country can ask for a PRESENZA or QuanBit demo, or tell us about a software project. Email info@reversun.com.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="container contactPage">
      <h1>Tell us your problem</h1>
      <p className="contactLinks">
        <a href={`mailto:${EMAIL}`}><Mail size={18} aria-hidden="true" />{EMAIL}</a>
      </p>
      <div className="contactCard">
        <Suspense fallback={<p>Loading the form…</p>}>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
