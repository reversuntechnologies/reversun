import { pageMeta } from "@/lib/seo";
import { EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy",
  description: "What reversun.com collects when you contact us, why, and how to have it deleted.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="container prose pageHead" style={{ paddingBottom: 72 }}>
      <h1>Privacy</h1>
      <p className="lead">
        This page covers the reversun.com website only. It does not cover the PRESENZA app or
        quanbit.tech.
      </p>
      <p className="muted">Last updated: 31 December 2026</p>

      <h2>What we collect</h2>
      <p>When you use the contact form, we receive:</p>
      <ul>
        <li>your name and email address</li>
        <li>the topic you choose and the message you write</li>
      </ul>
      <p>
        We also use your IP address for a short time to stop repeated spam messages. The company
        that hosts this site may keep standard server logs.
      </p>

      <h2>How we use it</h2>
      <p>We use your details to reply to you. We do not sell them or add you to a mailing list.</p>

      <h2>Who handles it</h2>
      <p>
        The site runs on Vercel, and Resend delivers the contact form messages to our mailbox. They
        process the data for us.
      </p>

      <h2>Cookies</h2>
      <p>This website does not use advertising or tracking cookies.</p>

      <h2>See or delete your details</h2>
      <p>
        Write to <a href={`mailto:${EMAIL}`} className="textLink">{EMAIL}</a> and we will send you a
        copy of what we hold, correct it or delete it.
      </p>
    </div>
  );
}
