import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSent(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(form.email.trim())) {
      newErrors.email =
        "Please enter a valid email.";
    }

    if (!form.message.trim()) {
      newErrors.message =
        "Please enter your message.";
    } else if (form.message.trim().length < 10) {
      newErrors.message =
        "Message should contain at least 10 characters.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSent(true);

    setForm({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <section className="page">
      <div className="page-header">
        <span className="page-eyebrow">
          CONTACT US
        </span>

        <h1>Let's Talk Travel</h1>


      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <span className="content-label">
            GET IN TOUCH
          </span>
          <br />
          <h3>
            Have a question? Our team is here to help.
          </h3>
          <br />

          <div className="contact-item">
            <div>📍</div>

            <div>
              <strong>Office</strong>
              <span>
                Coimbatore, Tamil Nadu
              </span>
            </div>
          </div>

          <div className="contact-item">
            <div>📧</div>

            <div>
              <strong>Email</strong>
              <span>
                support@tripcrafters.com
              </span>
            </div>
          </div>

          <div className="contact-item">
            <div>📞</div>

            <div>
              <strong>Phone</strong>
              <span>+91 98765 43210</span>
            </div>
          </div>

          <div className="office-hours">
            <strong>Office Hours</strong>
            <span>Monday – Saturday</span>
            <span>9:00 AM – 6:00 PM</span>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <h2>Send us a message</h2>

          <div className="form-group">
            <label htmlFor="contact-name">
              Your Name
            </label>

            <input
              id="contact-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            {errors.name && (
              <small>{errors.name}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">
              Your Email
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            {errors.email && (
              <small>{errors.email}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="message">
              Your Message
            </label>

            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us how we can help..."
            />

            {errors.message && (
              <small>{errors.message}</small>
            )}
          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Send Message →
          </button>

          {sent && (
            <div className="success inline-success">
              ✅ Message sent successfully!
            </div>
          )}
        </form>
      </div>
    </section>
  );
}