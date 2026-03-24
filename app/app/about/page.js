import styles from "../blog/blog.module.css";

export default function About() {
  return (
    <div className={styles.postPage}>
      <header className={styles.postHeader}>
        <h1 className={styles.pageTitle}>About me</h1>
      </header>
      
      <div className={styles.postContent} style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
        <p>Hey there,</p>
        <p>I’m so glad to meet you.</p>
        <p>I’m the CEO of <strong>THE MAHASA</strong> — a premier training &amp; development company building career-defining systems for the modern professional.</p>
        <p>I believe that in the AI age, deep domain expertise is the primary differentiator between mediocrity and excellence. That's why we focus on high-stakes industries like Healthcare, Logistics, and Banking.</p>
        <br/>
        <p>Our core pillars at THE MAHASA:</p>
        <ul>
          <li><strong>Enterprise-Grade Training</strong>: We've led training programs for thousands of professionals globally, focusing on real-world workflows and IT integration.</li>
          <li><strong>AI-Powered SaaS</strong>: We build proprietary intelligence layers like <em>Med-Audit AI</em> and <em>Logi-Chain Predictor</em> to automate complex domain logic.</li>
          <li><strong>Strategic Advisory</strong>: I advise firms on curriculum design and how to integrate AI-driven educational products into their workforce.</li>
        </ul>
        <br/>
        <p>I’ve seen how transformative the right knowledge can be. Whether it's mastering the $4.5T US Healthcare ecosystem or optimizing a global supply chain, we provide the frameworks that help you win.</p>
        <p>I share my real-time insights on <strong>THE MAHASA Letter</strong> and jam on industry trends on our podcast.</p>
        <br/>
        <p>It’s really nice to meet you. I'm looking forward to helping you master your domain.</p>
        <p>See you soon,</p>
        <p><strong>CEO, THE MAHASA</strong></p>
      </div>
    </div>
  );
}
