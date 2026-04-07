"use client";
import { useState } from "react";
import styles from "../training/domain.module.css";
import pageStyles from "../page.module.css";
import newsletterStyles from "../../components/Newsletter.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "",
    message: ""
  });
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", interest: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const renderToast = () => {
    if (status === "success") {
      return (
        <div className={newsletterStyles.toastPopup}>
          <div className={newsletterStyles.toastContent}>
            <span style={{ fontSize: "1.2rem", marginRight: "8px" }}>✅</span>
            <div><strong>Message Sent!</strong> We will get back to you shortly.</div>
          </div>
        </div>
      );
    }
    if (status === "error") {
      return (
        <div className={`${newsletterStyles.toastPopup} ${newsletterStyles.toastError}`}>
          <div className={newsletterStyles.toastContent}>
            <span style={{ fontSize: "1.2rem", marginRight: "8px" }}>❌</span>
            <div>Failed to send message. Please try again.</div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={pageStyles.homeContainer} style={{ padding: '40px 0' }}>
      <section className={styles.hero} style={{ textAlign: 'left', marginBottom: '60px' }}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>✉️ Get in Touch</span>
          <h1>Let&apos;s <span className="gradient-text">Connect</span></h1>
          <p style={{ maxWidth: '600px' }}>
            Whether you&apos;re looking for enterprise training, AI solutions, or a high-performance development partner, we&apos;re here to help.
          </p>
        </div>
      </section>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '80px' }}>
        <div>
          <h2 className={pageStyles.sectionHeader}>Enquiry Form</h2>
          <form onSubmit={handleSubmit} className={pageStyles.subscribeForm} style={{ flexDirection: 'column', gap: '20px', maxWidth: '100%' }}>
            <div style={{ display: 'flex', gap: '20px' }}>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name" 
                style={{ flex: 1, padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px' }} 
                required 
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Work Email" 
                style={{ flex: 1, padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px' }} 
                required 
              />
            </div>
            <select 
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              style={{ padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px', background: '#fff' }} 
              required
            >
              <option value="">Interest Area</option>
              <option value="Training Verticals">Training Verticals</option>
              <option value="SaaS Solutions">SaaS Solutions</option>
              <option value="Client Projects">Client Projects</option>
              <option value="General Enquiry">General Enquiry</option>
            </select>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your requirements..." 
              rows="6" 
              style={{ padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px', fontFamily: 'inherit' }} 
              required
            ></textarea>
            <button 
              type="submit" 
              disabled={status === "loading"}
              className={pageStyles.subscribeBtn} 
              style={{ width: 'fit-content', opacity: status === "loading" ? 0.7 : 1 }}
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
          </form>
          {renderToast()}
        </div>

        <div>
          <h2 className={pageStyles.sectionHeader}>Other ways to reach us</h2>
          <div style={{ marginTop: '24px' }}>
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Email</h4>
              <p style={{ color: '#555' }}>hello@themahasa.com</p>
            </div>
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Follow us</h4>
              <div style={{ display: 'flex', gap: '20px', marginTop: '12px' }}>
                <a href="https://www.linkedin.com/company/themahasa" target="_blank" rel="noopener" style={{ textDecoration: 'underline', color: '#000', fontWeight: '600' }}>LinkedIn</a>
                <a href="https://www.instagram.com/themahasa1/" target="_blank" rel="noopener" style={{ textDecoration: 'underline', color: '#000', fontWeight: '600' }}>Instagram</a>
                <a href="https://www.youtube.com/@Mahasa1" target="_blank" rel="noopener" style={{ textDecoration: 'underline', color: '#000', fontWeight: '600' }}>YouTube</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
