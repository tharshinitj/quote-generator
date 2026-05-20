import { useState } from "react";
import { toast } from "react-toastify";
import SectionTitle from "../components/SectionTitle";

const initialFormState = {
  name: "",
  email: "",
  message: ""
};

function ContactSection({ onSubmit }) {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      nextErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailPattern.test(formData.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = "Message should be at least 10 characters long.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      toast.error("Please fix the highlighted form fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit(formData);
      toast.success("Message sent successfully.");
      setFormData(initialFormState);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong while sending your message."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <SectionTitle
        eyebrow="Contact"
        title="Let us build something meaningful together"
        description="Use the contact form below to send a message directly to the backend API and store it securely in MongoDB."
      />
      <div className="contact-grid">
        <article className="glass-card contact-copy">
          <h3>Open to freelance, internships, and full-time opportunities</h3>
          <p>
            If you are looking for a developer who cares about good design, clean
            code, and dependable backend architecture, I would love to hear from you.
          </p>
          <div className="contact-highlights">
            <span>Fast communication</span>
            <span>API-first mindset</span>
            <span>Responsive design</span>
          </div>
        </article>

        <form className="glass-card contact-form" onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <small>{errors.name}</small>}
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <small>{errors.email}</small>}
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="6"
              placeholder="Tell me about your project or idea"
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && <small>{errors.message}</small>}
          </label>

          <button type="submit" className="primary-button submit-button" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;

