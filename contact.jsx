import React, { useState } from "react";
import { MapPin, Send, MessageCircle } from "lucide-react";

const EMPTY = { name: "", email: "", subject: "", message: "" };

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", placeholder: "Enter your name" },
  { name: "email", label: "Email Address", type: "email", placeholder: "Enter your email" },
  { name: "subject", label: "Subject", type: "text", placeholder: "Enter subject" },
];

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Enquiry (demo only):", form); // connect a backend here later
    setSent(true);
    setForm(EMPTY);
  };

  return (
    <section className="inner-page">
      <div className="page-hero">
        <span className="section-label">CONTACT US</span>

        <h1>
          Let's talk.
          <br />
          <span>We're listening.</span>
        </h1>

        <p>
          Have a business idea, partnership opportunity or technology
          challenge? Connect with us.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <h2>Start a conversation.</h2>

          <p>
            Share your requirements and our team can guide you towards the
            next steps.
          </p>

          <div className="contact-detail">
            <MapPin />
            <div>
              <h4>Location</h4>
              <p>Hyderabad, India</p>
            </div>
          </div>

          <div className="contact-detail">
            <MessageCircle />
            <div>
              <h4>Business Enquiries</h4>
              <p>Use the official contact page</p>
            </div>
          </div>

          <a
            href="https://www.s3datacomsolutions.com/contact"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Official Contact Page ↗
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>

          {FIELDS.map((f) => (
            <div className="field" key={f.name}>
              <label htmlFor={f.name}>{f.label}</label>
              <input
                id={f.name}
                name={f.name}
                type={f.type}
                value={form[f.name]}
                onChange={handleChange}
                placeholder={f.placeholder}
                required
              />
            </div>
          ))}

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows="5"
              required
            />
          </div>

          <button type="submit" className="primary-button">
            Send Message <Send size={17} />
          </button>

          {sent && (
            <p className="form-success" role="status">
              Thank you! Your message was captured (demo only, nothing is sent yet).
            </p>
          )}

          <small>Demo form only. Messages are not sent or stored yet.</small>
        </form>
      </div>
    </section>
  );
};

export default Contact;