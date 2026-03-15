import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const titleRef = useReveal();
  const subRef = useReveal();
  const linksRef = useReveal();
  const formRef = useReveal();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString(),
    })
      .then(() => setSubmitted(true))
      .catch(() => alert('Something went wrong. Please try emailing directly.'));
  };

  return (
    <section id="contact">
      <h2 className="contact-title reveal" ref={titleRef}>
        Let's build<br />something.
      </h2>
      <p className="contact-sub reveal" ref={subRef}>
        Open to ML Engineering · Software Development · Data Engineering · Sydney &amp; Remote
      </p>
      <div className="contact-links reveal" ref={linksRef}>
        <a href="mailto:shreeshailya.patil.student@uts.edu.au" className="btn btn-primary">
          shreeshailya.patil.student@uts.edu.au
        </a>
        <a href="https://linkedin.com/in/shreeshailya-patil-353985211/" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href="https://github.com/ShreePatil19" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>

      <div className="contact-form-wrapper reveal" ref={formRef}>
        {submitted ? (
          <div className="form-success">
            <span className="form-success-icon">✓</span>
            <p>Thanks for reaching out! I'll get back to you soon.</p>
          </div>
        ) : (
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden-field" style={{ display: 'none' }}>
              <label>Don't fill this out: <input name="bot-field" /></label>
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="your@email.com" required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="What would you like to discuss?" required />
            </div>

            <button type="submit" className="btn btn-primary form-submit">
              Send Message →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
