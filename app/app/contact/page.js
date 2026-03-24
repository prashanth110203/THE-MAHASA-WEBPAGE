"use client";
import styles from "../training/domain.module.css";
import pageStyles from "../page.module.css";

export default function Contact() {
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

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
        <div>
          <h2 className={pageStyles.sectionHeader}>Enquiry Form</h2>
          <form className={pageStyles.subscribeForm} style={{ flexDirection: 'column', gap: '20px', maxWidth: '100%' }}>
            <div style={{ display: 'flex', gap: '20px' }}>
              <input type="text" placeholder="Name" style={{ flex: 1, padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px' }} required />
              <input type="email" placeholder="Work Email" style={{ flex: 1, padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px' }} required />
            </div>
            <select style={{ padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px', background: '#fff' }} required>
              <option value="">Interest Area</option>
              <option value="training">Training Verticals</option>
              <option value="saas">SaaS Solutions</option>
              <option value="projects">Client Projects</option>
              <option value="other">General Enquiry</option>
            </select>
            <textarea placeholder="Tell us about your requirements..." rows="6" style={{ padding: '16px', border: '1px solid #eaeaea', borderRadius: '8px', fontFamily: 'inherit' }} required></textarea>
            <button type="submit" className={pageStyles.subscribeBtn} style={{ width: 'fit-content' }}>
              Send Message
            </button>
          </form>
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
                <a href="#" style={{ textDecoration: 'underline', color: '#000', fontWeight: '600' }}>LinkedIn</a>
                <a href="#" style={{ textDecoration: 'underline', color: '#000', fontWeight: '600' }}>Twitter</a>
                <a href="#" style={{ textDecoration: 'underline', color: '#000', fontWeight: '600' }}>YouTube</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
