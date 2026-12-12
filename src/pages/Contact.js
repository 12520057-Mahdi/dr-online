// =====================================================================
// Contact.js  —  Contact form  (URL: "/contact")
// ---------------------------------------------------------------------
// Same idea as the Week 5 Forms example:
//   - ONE state object holds all the fields (controlled form)
//   - handleSubmit checks the values and collects errors in an array
// Improvement: errors and the success message are shown ON the page
// instead of alert(), which is better UX.
// No backend in Phase 1, so the message is saved in localStorage.
// =====================================================================

import { useState } from "react";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { loadData, saveData } from "../utils/storage";
import "../styles/Contact.css";

const emptyForm = { fname: "", email: "", subject: "General question", message: "" };

const Contact = () => {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState([]);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = [];
    if (!values.fname.trim()) newErrors.push("Full name is required.");
    if (!values.email.trim()) newErrors.push("Email is required.");
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) newErrors.push("Email is not valid.");
    if (values.message.trim().length < 10) newErrors.push("Message must be at least 10 characters.");

    setErrors(newErrors);
    if (newErrors.length > 0) return;

    // keep a copy of every message (Phase 2: send it to the backend instead)
    const messages = loadData("messages", []);
    saveData("messages", [...messages, { ...values, date: new Date().toISOString() }]);

    setSent(true);
    setValues(emptyForm);
  };

  return (
    <div className="contact">
      {/* ---------- Left side: info panel ---------- */}
      <div className="leftSide">
        <h1>Get in touch</h1>
        <p>
          Questions about the platform, or want to join as a doctor? Send us a
          message and we'll reply within two working days.
        </p>
        <ul className="contactInfo">
          <li><EmailIcon /> support@dronline.com</li>
          <li><PhoneIcon /> +961 1 000 000</li>
          <li><LocationOnIcon /> Beirut, Lebanon</li>
        </ul>
        <p className="emergency">
          For medical emergencies, do not use this form. Call your local
          emergency number.
        </p>
      </div>

      {/* ---------- Right side: the form ---------- */}
      <div className="rightSide">
        {sent ? (
          <div className="success">
            <CheckCircleIcon />
            <h2>Message sent!</h2>
            <p className="muted">Thank you for contacting Dr. Online.</p>
            <button className="btn btn-outline" onClick={() => setSent(false)}>
              Send another message
            </button>
          </div>
        ) : (
          <form id="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>Send a message</h2>

            {errors.length > 0 && (
              <ul className="errorBox">
                {errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            )}

            <label htmlFor="fname">Full Name</label>
            <input id="fname" name="fname" type="text" placeholder="Enter full name..."
              value={values.fname} onChange={handleChange} />

            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="Enter email..."
              value={values.email} onChange={handleChange} />

            <label htmlFor="subject">Subject</label>
            <select id="subject" name="subject" value={values.subject} onChange={handleChange}>
              <option>General question</option>
              <option>I am a doctor and want to join</option>
              <option>Report a problem</option>
              <option>Suggestion</option>
            </select>

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Enter message..."
              value={values.message} onChange={handleChange} />

            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
