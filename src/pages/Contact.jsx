import { useState } from "react";
import { Social } from "./Home";
import { Resume } from "../components/Header";
const email = "saptarshidhibar422@gmail.com";
export default function Contact() {
  const [note, set] = useState("");
  function compose(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const [name, from, topic, body] = ["name", "email", "topic", "message"].map(
      (k) => data.get(k).trim(),
    );
    if (!name || !body) return set("Please enter your name and a message.");
    set(
      "Send the draft in your email app. If it didn’t open, use the address listed here.",
    );
    location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(topic + " – " + name) +
      "&body=" +
      encodeURIComponent(body + "\n\n" + name + "\n" + from);
  }
  return (
    <section className="split" id="contact" tabIndex={-1}>
      <div>
        <small>06 / Contact</small>
        <h2>Get in touch</h2>
        <p>
          Open to conversations about AI engineering and Python development.
        </p>
        <a href={"mailto:" + email}>{email}</a>
        <p>
          <a href="tel:+918016323773">+91 80163 23773</a> · Pune, India
        </p>
        <Resume />
        <Social />
      </div>
      <form onSubmit={compose}>
        <label>
          Your name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Topic
          <select name="topic">
            {[
              "An opportunity",
              "Collaboration",
              "Consulting",
              "Just saying hello",
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea name="message" rows="4" required />
        </label>
        <button className="btn primary">Open email draft ↗</button>
        <p role="status">{note}</p>
      </form>
    </section>
  );
}
