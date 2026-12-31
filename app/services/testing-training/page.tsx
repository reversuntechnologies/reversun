import ServicePage from "@/components/ServicePage";
import { pageMeta } from "@/lib/seo";

const title = "Software Testing, SEO and Training";
const description =
  "Software testing, security checks, website speed, SEO and training for colleges and teams. See what you get with each one.";

export const metadata = pageMeta({ title, description, path: "/services/testing-training" });

export default function Page() {
  return (
    <ServicePage
      slug="testing-training"
      heading="Testing, SEO and training"
      lead="We find what is wrong with an app or website, make it faster and easier to find, and train colleges and teams."
    />
  );
}
