import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const path = "/guides/stop-proxy-attendance";
const title = "How to Stop Proxy Attendance in College";
const description =
  "Six ways to take college attendance compared: what each one needs, how fast it is and how students still cheat it. With a one-week test you can run yourself.";
const updated = "2026-12-31";

export const metadata = pageMeta({ title, description, path });

const ways = [
  { way: "Roll call", needs: "Nothing", speed: "About 4 min for 60 students", cheat: "A friend answers" },
  { way: "Signature sheet", needs: "Paper", speed: "Goes round during the class", cheat: "A friend signs" },
  { way: "ID card reader", needs: "Cards and a reader", speed: "One by one", cheat: "A friend brings the card" },
  { way: "Fingerprint machine", needs: "A machine for each room", speed: "One by one, so a queue forms", cheat: "Hard to cheat, but students can mark and leave" },
  { way: "QR code", needs: "A screen and phones", speed: "Fast", cheat: "A photo of the code is sent to a friend" },
  { way: "Location (GPS) app", needs: "Phones", speed: "Fast", cheat: "Fake location apps, and GPS is weak indoors" },
];

export default function GuidePage() {
  return (
    <>
      <JsonLd data={breadcrumbs(["How to stop proxy attendance", path])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          datePublished: updated,
          dateModified: updated,
          mainEntityOfPage: `${SITE_URL}${path}`,
          image: `${SITE_URL}/opengraph-image`,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />

      <article className="container prose guide pageHead">
        <h1>How to stop proxy attendance in college</h1>
        <p className="muted">By Reversun. Updated 31 December 2026.</p>
        <p className="lead">
          Proxy attendance is when one student marks another student present. The best way to stop it
          is to use a method a friend cannot do for you, mark at a time students cannot guess, and
          compare the list with a head count now and then.
        </p>

        <h2>Six common ways, compared</h2>
        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Way</th>
                <th scope="col">What you need</th>
                <th scope="col">Speed</th>
                <th scope="col">How it still fails</th>
              </tr>
            </thead>
            <tbody>
              {ways.map((row) => (
                <tr key={row.way}>
                  <th scope="row">{row.way}</th>
                  <td data-label="You need: ">{row.needs}</td>
                  <td data-label="Speed: ">{row.speed}</td>
                  <td data-label="How it still fails: ">{row.cheat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The roll call time is simple arithmetic: 60 names at 4 seconds each. Your class may be
          faster or slower.
        </p>

        <h2>Find out how big your problem is</h2>
        <p>Before you buy anything, run this test for one week.</p>
        <ol>
          <li>Pick five classes in different years. Do not tell anyone.</li>
          <li>Let the teacher take attendance in the usual way.</li>
          <li>Ten minutes later, count the heads in the room.</li>
          <li>Write down both numbers. The difference is your proxies, plus the students who left.</li>
        </ol>
        <p>
          For example, if the list says 58 and you count 51, seven students are marked present but are
          not in the room. If the numbers match all week, you do not need a new system.
        </p>

        <h2>Four things that help with any method</h2>
        <ul>
          <li>Take attendance at different times, not always in the first five minutes.</li>
          <li>Count heads once a week and compare the number with the list.</li>
          <li>Let students see their own attendance, so mistakes are found early.</li>
          <li>Give a clear way to ask for leave, so there is less reason to cheat.</li>
        </ul>

        <h2>Questions to ask before you buy a system</h2>
        <ul>
          <li>How long does a class of 60 take? Ask to see it, with your own students.</li>
          <li>What must we buy for each room, and who repairs it?</li>
          <li>What happens when the internet is down?</li>
          <li>Can the teacher correct a mistake?</li>
          <li>What student data is stored, where, and who can see it?</li>
          <li>Can we get our data out if we stop using it?</li>
        </ul>

        <h2>Where our own app fits</h2>
        <p>
          We make an attendance app called PRESENZA, so read this part knowing that. It marks a full
          class in about 1 minute using only phones, and it is made to make proxies much harder. No
          system can honestly promise zero, so we suggest the head count test with ours too.
        </p>
        <p>
          <Link href="/product/presenza" className="textLink">See what PRESENZA does</Link>
        </p>
      </article>

      <ContactBand title="Want to test it in one class?" href="/contact?item=PRESENZA" />
    </>
  );
}
