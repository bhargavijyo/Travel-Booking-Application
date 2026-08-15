import React, { useId, useState } from "react";

const initialState = { name: "", email: "", message: "" };

export default function Contact() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.message.trim()) nextErrors.message = "Message is required.";
    else if (form.message.trim().length < 10) nextErrors.message = "Message should be at least 10 characters long.";

    return nextErrors;
  };

  const submit = (e) => {
    e.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    setForm(initialState);
    setErrors({});
  };

  return (
    <section className="section page-section">
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">WE'RE HERE TO HELP</span>
          <h1>Let's plan something memorable.</h1>
          <p className="lead">Have a question about a destination, hotel or booking? Send us a message.</p>
          <div className="contact-info">
            <div><strong>📧 Email</strong><span>support@travelgo.demo</span></div>
            <div><strong>📞 Phone</strong><span>+91 98765 43210</span></div>
            <div><strong>🕘 Hours</strong><span>Mon-Sat, 9 AM - 6 PM</span></div>
          </div>
        </div>

        <form className="form-card" onSubmit={submit} noValidate>
          <h2>Contact us</h2>
          {submitted && <div className="success-message">Thanks! Your message has been submitted successfully.</div>}
          <div className="form-group">
            <label htmlFor={nameId}>Name *</label>
            <input
              id={nameId}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Your name"
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <small>{errors.name}</small>}
          </div>
          <div className="form-group">
            <label htmlFor={emailId}>Email *</label>
            <input
              id={emailId}
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@example.com"
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <small>{errors.email}</small>}
          </div>
          <div className="form-group">
            <label htmlFor={messageId}>Message *</label>
            <textarea
              id={messageId}
              rows="6"
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              placeholder="How can we help?"
              className={errors.message ? "input-error" : ""}
            ></textarea>
            {errors.message && <small>{errors.message}</small>}
          </div>
          <button className="btn btn-primary full-width" type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}