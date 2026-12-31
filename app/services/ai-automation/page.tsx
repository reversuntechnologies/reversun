import ServicePage from "@/components/ServicePage";
import { pageMeta } from "@/lib/seo";

const title = "AI Automation, Chatbots and Dashboards";
const description =
  "AI tools for repeated work, chatbots, document processing and dashboards. See what you get with each one, and when AI is not the answer.";

export const metadata = pageMeta({ title, description, path: "/services/ai-automation" });

export default function Page() {
  return (
    <ServicePage
      slug="ai-automation"
      heading="AI and automation"
      lead="We build AI tools for everyday work: answering questions, reading documents and making reports. We also tell you when you don't need AI."
    />
  );
}
