import { channels, Icon } from "../components/ProfileParts";
export default function Contact({ onSubmit }) {
  return (
    <section className="view w" id="contact">
      <div className="reach">
        <div className="kicker">Contact</div>
        <h1>
          Let’s build
          <br />
          <span>something.</span>
        </h1>
        <p>
          Have a project, idea, or opportunity in mind? I’d love to hear from
          you. Reach out through any of the channels below or send a message.
        </p>
        <div className="channels">
          {channels.map(([name, url, icon]) => (
            <a
              key={icon}
              className={icon === "document" ? "dlb" : undefined}
              href={url}
              download={icon === "document" || undefined}
            >
              <Icon name={icon} />
              {name}
              <Icon name="arrow" />
            </a>
          ))}
        </div>
        <a className="phone" href="tel:+918016323773">
          +91 80163 23773
        </a>
      </div>
      <form id="cf" onSubmit={onSubmit}>
        <h2>Send a message</h2>
        <label>
          Name
          <input
            id="n"
            enterKeyHint="next"
            required
            autoComplete="name"
            placeholder="Your name"
          />
        </label>
        <label>
          Email
          <input
            id="e"
            type="email"
            inputMode="email"
            enterKeyHint="next"
            autoCapitalize="none"
            required
            autoComplete="email"
            placeholder="Your email address"
          />
        </label>
        <label>
          Topic
          <select name="t">
            <option>Let’s discuss a project</option>
            <option value="Opportunity">An opportunity</option>
            <option>Collaboration</option>
            <option>Consulting</option>
            <option value="Hello">Just saying hello</option>
          </select>
        </label>
        <label>
          Message
          <textarea
            id="m"
            required
            placeholder="Tell me a bit about what you have in mind…"
          />
        </label>
        <button className="btn p" type="submit">
          Open email draft <Icon name="up" />
        </button>
        <p id="note" role="status" />
      </form>
    </section>
  );
}
