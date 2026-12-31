import ServicePage from "@/components/ServicePage";
import { pageMeta } from "@/lib/seo";

const title = "Software and App Development in Chennai";
const description =
  "We build websites, mobile apps, business software, online stores and games. See what you get with each one, and when you don't need it.";

export const metadata = pageMeta({ title, description, path: "/services/software-development" });

export default function Page() {
  return (
    <ServicePage
      slug="software-development"
      heading="Software and app development"
      lead="Reversun is a software company in Chennai, India. We build websites, mobile apps, business software, online stores and games."
    />
  );
}
