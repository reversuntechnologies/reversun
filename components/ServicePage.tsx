import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import { serviceDetails } from "@/lib/serviceDetails";
import { serviceGroups, SITE_URL } from "@/lib/site";

export default function ServicePage({ slug, heading, lead }: { slug: string; heading: string; lead: string }) {
  const group = serviceGroups.find((item) => item.slug === slug);
  if (!group) throw new Error(`No service group called ${slug}`);
  const path = `/services/${slug}`;

  return (
    <>
      <JsonLd data={breadcrumbs(["Services", "/services"], [heading, path])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": group.services.map((service) => ({
            "@type": "Service",
            name: service.name,
            description: service.summary,
            url: `${SITE_URL}${path}`,
            areaServed: "Worldwide",
            provider: { "@id": `${SITE_URL}/#organization` },
          })),
        }}
      />

      <section className="container hero">
        <h1>{heading}</h1>
        <p className="lead">{lead}</p>
        <Link href="/contact" className="button">Tell us your problem</Link>
      </section>

      <div className="container detailCards">
        {group.services.map((service) => (
          <section key={service.name} className="detailCard">
            <h2>{service.name}</h2>
            <p>{service.summary}</p>
            <h3>What you get</h3>
            <ul>
              {serviceDetails[service.name].get.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h3>When you don&apos;t need it</h3>
            <p>{serviceDetails[service.name].skip}</p>
            <Link href={`/contact?item=${encodeURIComponent(service.name)}`} className="textLink">
              Ask about {service.name}
            </Link>
          </section>
        ))}
      </div>

      <section className="section">
        <div className="container centered">
          <div className="sectionHead">
            <h2>Our other services</h2>
          </div>
          <ul className="linkRow">
            {serviceGroups.filter((item) => item.slug !== slug).map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`} className="textLink">{item.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand title="Not sure which one you need?" />
    </>
  );
}
