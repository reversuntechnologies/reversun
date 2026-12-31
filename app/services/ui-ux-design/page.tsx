import ServicePage from "@/components/ServicePage";
import { pageMeta } from "@/lib/seo";

const title = "UI/UX Design, Website Redesign and Planning";
const description =
  "UI/UX design, website redesign, first versions for startups and system design. See what you get with each one, and when you don't need it.";

export const metadata = pageMeta({ title, description, path: "/services/ui-ux-design" });

export default function Page() {
  return (
    <ServicePage
      slug="ui-ux-design"
      heading="Design and planning"
      lead="Good software starts before the code. We design the screens, plan the system and help you build the right thing first."
    />
  );
}
