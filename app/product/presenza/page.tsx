import Image from "next/image";
import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";

const path = "/product/presenza";
const title = "PRESENZA: 1-Minute Attendance App for Colleges";
const description =
  "PRESENZA is an attendance app for colleges in any country. A teacher marks a full class in about 1 minute using only phones, with no machines or cards.";

export const metadata = pageMeta({ title, description, path });

const rollCall = [
  { students: 40, time: "2 min 40 s" },
  { students: 60, time: "4 min" },
  { students: 70, time: "4 min 40 s" },
];

const people = [
  {
    who: "Teachers",
    points: [
      "Mark a full class in about 1 minute",
      "Correct any student by hand before saving",
      "See who is present and who is absent straight away",
      "Mark attendance at events too",
    ],
  },
  {
    who: "Students",
    points: [
      "See their own attendance at any time",
      "Download it as a PDF report",
      "Ask for on-duty (OD) leave in the app",
      "Follow the request until it is approved",
    ],
  },
  {
    who: "Mentors and HODs",
    points: [
      "Mentors see the attendance of their own students",
      "Mentors approve OD requests first, then the HOD",
      "Give a reason when a request is rejected",
    ],
  },
];

const questions = [
  {
    question: "What is PRESENZA?",
    answer:
      "PRESENZA is an attendance app for colleges, made by Reversun in Chennai, India. It marks a full class in about 1 minute using only phones.",
  },
  {
    question: "Does PRESENZA stop proxy attendance?",
    answer:
      "It is made to make proxies much harder than with roll call or a signature sheet. No attendance system can honestly promise zero proxies, so teachers can also check and correct the list before saving it.",
  },
  {
    question: "Which phones does it work on?",
    answer: "PRESENZA works on Android phones. If your students use other phones, tell us and we will discuss it.",
  },
  {
    question: "Can a college outside India use PRESENZA?",
    answer:
      "Yes, colleges in any country can ask for it. We show you a demo online first. Then we check with you that it suits your phones and your country's data rules before you decide. The app is in English.",
  },
  {
    question: "How much does PRESENZA cost?",
    answer:
      "It depends on the size of your college. Send us the number of students and departments, and we will reply with a price.",
  },
  {
    question: "Can PRESENZA work with the ERP our college already uses?",
    answer:
      "Often, yes. It depends on how the ERP shares its data. Tell us which one you use and we will check before you decide.",
  },
];

export default function PresenzaPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Products", "/product"], ["PRESENZA", path])} />

      <section className="productBand presenza">
        <div className="container productBandInner">
          <p className="productBandName">
            <Image src="/products/presenza-mark.png" alt="" width={96} height={96} loading="eager" />
            PRESENZA
          </p>
          <h1>The 1-minute attendance app for colleges</h1>
          <p className="bandLead">
            A teacher marks a full class in about 1 minute using only phones. There are no machines
            or cards to buy. Marking works without internet, and only saving the list needs a connection.
          </p>
          <Link href="/contact?item=PRESENZA" className="button">Ask for a demo</Link>
          <p className="bandNote">Online demos for colleges in any country</p>
        </div>
      </section>

      <section className="section">
        <div className="container centered">
          <div className="sectionHead">
            <h2>How much class time does roll call take?</h2>
            <p>At 4 seconds for each name, this is the time for one class.</p>
          </div>
          <div className="tableWrap">
            <table>
              <thead>
                <tr><th scope="col">Class size</th><th scope="col">Roll call</th><th scope="col">PRESENZA</th></tr>
              </thead>
              <tbody>
                {rollCall.map((row) => (
                  <tr key={row.students}>
                    <th scope="row">{row.students} students</th>
                    <td>{row.time}</td>
                    <td>about 1 min</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="tableNote">
            With 60 students and 6 classes a day, roll call takes 24 minutes. PRESENZA takes about 6.
            Time your own class once to get your real number.
          </p>
        </div>
      </section>

      <section className="section sectionTint">
        <div className="container centered">
          <div className="sectionHead">
            <h2>What each person can do</h2>
          </div>
          <div className="detailCards three">
            {people.map((person) => (
              <div key={person.who} className="detailCard">
                <h3>{person.who}</h3>
                <ul>
                  {person.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container centered">
          <div className="sectionHead">
            <h2>Do you sell college software?</h2>
            <p>
              We are open to partnerships with ERP and college software companies that want to offer
              fast attendance to their customers.
            </p>
          </div>
          <div className="buttonRow">
            <Link href="/contact?item=PRESENZA" className="button">Talk about a partnership</Link>
            <Link href="/guides/stop-proxy-attendance" className="textLink">
              Read: how to stop proxy attendance
            </Link>
          </div>
        </div>
      </section>

      <Faq items={questions} />
      <ContactBand title="See it in your own classroom" href="/contact?item=PRESENZA" />
    </>
  );
}
