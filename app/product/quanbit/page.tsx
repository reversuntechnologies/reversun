import Image from "next/image";
import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";

const path = "/product/quanbit";
const title = "QuanBit: Quantum Computing Lab for Colleges";
const description =
  "QuanBit is a quantum computing lab in the browser, for colleges in any country. Students build circuits, see qubits in 3D and get help from an AI tutor.";

export const metadata = pageMeta({ title, description, path });

const uses = [
  {
    who: "Students",
    points: [
      "51 guided modules, from Bell states to Shor's algorithm",
      "Build a circuit by dragging and dropping",
      "Turn a qubit in 3D and see what each gate does",
      "Ask the AI tutor for a hint when stuck",
    ],
  },
  {
    who: "Teachers",
    points: [
      "A dashboard that shows how the class is doing",
      "Students grouped under their own teacher",
      "See the mistakes students make most often",
      "Simple Mode for beginners, Technical Mode with the full mathematics",
    ],
  },
  {
    who: "Colleges",
    points: [
      "Nothing to install, because it runs in the browser",
      "No quantum hardware to buy",
      "The same circuit shown as Qiskit, Cirq and PennyLane code",
      "Menus and AI tutor in 9 languages, including English, Spanish, French, German and Hindi",
    ],
  },
];

const lab = [
  { time: "5 min", title: "Meet a qubit", text: "Open the 3D qubit. Set it to 0, then to 1, then to the plus state halfway between them." },
  { time: "10 min", title: "Add one gate", text: "Put a Hadamard gate on a qubit that starts at 0. The two results become 50% and 50%." },
  { time: "20 min", title: "Link two qubits", text: "Add a CNOT gate after the Hadamard. Now only 00 and 11 appear. This is a Bell state." },
  { time: "10 min", title: "Explain it back", text: "Each student changes one gate and tells a partner why the result changed." },
];

const questions = [
  {
    question: "Do students need to know physics first?",
    answer:
      "No. Simple Mode explains each idea with everyday examples. Students who want the mathematics can switch to Technical Mode.",
  },
  {
    question: "Does QuanBit use a real quantum computer?",
    answer:
      "No, it simulates one in the browser. That is enough for a first course, and students can run a circuit as many times as they like without waiting.",
  },
  {
    question: "Which languages does QuanBit work in?",
    answer:
      "The menus and the AI tutor work in English, Spanish, French, German, Japanese, Chinese, Hindi, Tamil and Telugu. The text of the newer modules is in English.",
  },
  {
    question: "Which departments is QuanBit for?",
    answer:
      "It suits computer science, IT, AI, electronics and electrical engineering students, and anyone taking a quantum computing elective.",
  },
  {
    question: "How can our college try QuanBit?",
    answer:
      "Open quanbit.tech and try it yourself first. To use it with a class, send us a message from any country and we will help you set it up online.",
  },
];

export default function QuanbitPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Products", "/product"], ["QuanBit", path])} />

      <section className="productBand quanbit">
        <div className="container productBandInner">
          <p className="productBandName">
            <Image src="/products/quanbit-logo.png" alt="" width={96} height={96} loading="eager" />
            QuanBit
          </p>
          <h1>A quantum computing lab for your college</h1>
          <p className="bandLead">
            Students build real circuits, see every step in 3D and get help from an AI tutor. It all
            runs in the browser.
          </p>
          <div className="buttonRow">
            <Link href="/contact?item=QuanBit" className="button">Ask for a demo</Link>
            <Link href="https://www.quanbit.tech" className="textLink">Visit quanbit.tech</Link>
          </div>
          <p className="bandNote">Online demos for colleges in any country</p>
        </div>
      </section>

      <section className="section">
        <div className="container centered">
          <div className="sectionHead">
            <h2>What each person gets</h2>
          </div>
          <div className="detailCards three">
            {uses.map((use) => (
              <div key={use.who} className="detailCard">
                <h3>{use.who}</h3>
                <ul>
                  {use.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sectionTint">
        <div className="container centered">
          <div className="sectionHead">
            <h2>A first lab class in 45 minutes</h2>
            <p>You can teach this tomorrow. It needs only a browser.</p>
          </div>
          <ol className="lab">
            {lab.map((step) => (
              <li key={step.title}>
                <strong>{step.time}</strong>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq items={questions} />
      <ContactBand title="Bring quantum computing to your class" href="/contact?item=QuanBit" />
    </>
  );
}
