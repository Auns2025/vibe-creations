import React, { useState } from "react";
import {
  ArrowUpRight,
  Phone,
  MapPin,
  MessageCircle,
  Mail,
  X,
} from "lucide-react";
import Reveal from "./Reveal";
import { email } from "../data/site";
const number = "971522812788";
const chat = (message) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
export default function Contact() {
  const [open, setOpen] = useState(false);
  function submit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.open(
      chat(
        `Hello Vibe Creations Media!\nName: ${d.get("name")}\nEmail: ${d.get("email")}\nService: ${d.get("service")}\nProject: ${d.get("message")}`
      ),
      "_blank",
      "noopener,noreferrer"
    );
  }
  return (
    <>
      <section id="contact" className="contact-v3 section">
        <div className="wrap contact-grid">
          <Reveal>
            <div className="eyebrow">06 / CONTACT US</div>
            <h2>
              Tell us your
              <br />
              <em>next story.</em>
            </h2>
            <p>Have a project in mind? We'd love to hear from you.</p>
            <div className="contact-details">
              <a href="tel:+971522812788">
                <Phone /> +971 52 2812 788
              </a>
              <a href="tel:+971509525098">
                <Phone /> +971 50 9525 098
              </a>
              <a href={"mailto:" + email}>
                <Mail /> {email}
              </a>
              <span>
                <MapPin /> Sharjah Media City, UAE
              </span>
            </div>
          </Reveal>
          <Reveal>
            <form className="enquiry" onSubmit={submit}>
              <h3>Project enquiry</h3>
              <label>
                Your name
                <input
                  name="name"
                  required
                  placeholder="Full name"
                  autoComplete="name"
                />
              </label>
              <label>
                Email address
                <input
                  name="email"
                  required
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                />
              </label>
              <label>
                Interested in
                <select name="service" required defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {[
                    "Photography",
                    "Videography",
                    "Live streaming",
                    "Cinematography",
                    "Other",
                  ].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Tell us about your project
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Your ideas, dates and requirements"
                />
              </label>
              <button type="submit">
                Send via WhatsApp <ArrowUpRight />
              </button>
              <small>Opens WhatsApp with your enquiry ready to send.</small>
            </form>
          </Reveal>
        </div>
      </section>
      <aside className="wa-widget">
        {open && (
          <div className="wa-panel" role="dialog" aria-label="WhatsApp chat">
            <div className="wa-head">
              <strong>Vibe Creations Media</strong>
              <button onClick={() => setOpen(false)} aria-label="Close chat">
                <X />
              </button>
            </div>
            <p>Hello! How can we help with your next project?</p>
            <a
              href={chat(
                "Hello Vibe Creations Media! I would like to discuss a project."
              )}
              target="_blank"
              rel="noreferrer"
            >
              Start WhatsApp chat <ArrowUpRight size={18} />
            </a>
          </div>
        )}
        <button
          className="wa-toggle"
          aria-label={open ? "Close WhatsApp popup" : "Open WhatsApp popup"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <MessageCircle />}
        </button>
      </aside>
    </>
  );
}
