"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { EMAIL, serviceGroups, services } from "@/lib/site";

const products = ["PRESENZA", "QuanBit", "Token Budget"];
const other = "Something else";
const options = [...products, ...services.map((service) => service.name), other];

export default function ContactForm() {
  // Links such as /contact?item=PRESENZA choose the topic in advance.
  const requested = useSearchParams().get("item") ?? "";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const type = products.includes(String(data.inquiryArea)) ? "product" : "service";
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error);
      }
      setStatus("sent");
    } catch (reason) {
      setError((reason instanceof Error && reason.message) || "Your message could not be sent.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="formMessage" role="status">
        <h2>Message sent</h2>
        <p>Thank you. We will reply to you by email.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="inquiryArea">What is it about?</label>
        <select
          id="inquiryArea"
          name="inquiryArea"
          defaultValue={options.includes(requested) ? requested : ""}
          required
        >
          <option value="" disabled>Choose one</option>
          <optgroup label="Our products">
            {products.map((product) => (
              <option key={product}>{product}</option>
            ))}
          </optgroup>
          {serviceGroups.map((group) => (
            <optgroup key={group.title} label={group.title}>
              {group.services.map((service) => (
                <option key={service.name}>{service.name}</option>
              ))}
            </optgroup>
          ))}
          <option>{other}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" maxLength={120} required />
      </div>
      <div className="field">
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required />
      </div>
      <div className="field">
        <label htmlFor="message">Your message (optional)</label>
        <textarea
          id="message"
          name="message"
          maxLength={4000}
          placeholder="Your college or company, your country and what you need"
        />
      </div>
      {/* Hidden from people; the server drops messages from bots that fill it in. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && (
        <p className="formMessage formError" role="alert">
          {error} You can also write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      )}
      <div className="buttonRow">
        <button type="submit" className="button" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <span className="formNote">
          We use your details only to reply. <Link href="/privacy">Privacy</Link>
        </span>
      </div>
    </form>
  );
}
