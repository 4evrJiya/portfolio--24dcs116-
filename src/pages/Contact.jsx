import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Form Submitted!");
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="section-inner">
          <p className="eyebrow">Portfolio / Contact</p>

          <h1 className="contact-title">
            Let's <em>talk.</em>
          </h1>

          <p className="contact-intro">
            Have a question, an opportunity, or simply want to say hello?
            Send me a message.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="section-inner">
          <div className="contact-grid">
            
            <div className="contact-info">
              <p className="contact-label">Get in touch</p>

              <h2>
                Good things usually
                <br />
                start with a <em>hello.</em>
              </h2>

              <p className="contact-note">
                I'm always open to interesting conversations, collaborations,
                opportunities, and ideas worth exploring.
              </p>

              <div className="contact-details">
                <div>
                  <span>Email</span>
                  <p>Let's connect through the form.</p>
                </div>

                <div>
                  <span>Based in</span>
                  <p>India</p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">Name</label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="message">Message</label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me what's on your mind..."
                  value={form.message}
                  onChange={handleChange}
                  rows="6"
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Message
                <span>↗</span>
              </button>
            </form>

          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;