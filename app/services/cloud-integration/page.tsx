import ServicePage from "@/components/ServicePage";
import { pageMeta } from "@/lib/seo";

const title = "Cloud, Software Integration and Support";
const description =
  "Cloud management, software integration, WhatsApp automation and maintenance. See what you get with each one, and when you don't need it.";

export const metadata = pageMeta({ title, description, path: "/services/cloud-integration" });

export default function Page() {
  return (
    <ServicePage
      slug="cloud-integration"
      heading="Cloud, integration and support"
      lead="We keep your software running, connect it to the other systems you use, and fix it when something breaks."
    />
  );
}
