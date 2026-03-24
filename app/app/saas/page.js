import styles from "../blog/blog.module.css";
import pageStyles from "../page.module.css";

export default function SaaS() {
  return (
    <div className={styles.blogContainer}>
      <h1 className={styles.pageTitle}>AI-Powered <span className="gradient-text">SaaS Solutions</span></h1>
      <p className={styles.postExcerpt} style={{ marginBottom: '40px' }}>
        We build proprietary intelligence layers for industry-specific challenges. 
        Our tools are designed to automate complex domain logic and drive operational excellence.
      </p>

      <div className={pageStyles.linksList}>
        <div className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <div className="badge-small" style={{ marginBottom: '12px', display: 'inline-block', padding: '4px 12px', background: 'rgba(108,92,231,0.1)', color: '#6c5ce7', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(108,92,231,0.2)' }}>HEALTHCARE IT</div>
            <h3>Med-Audit AI</h3>
            <p>Automated HIPAA compliance engine and claims auditing. Reduces denial rates by 40% through predictive scrubbing and real-time adjudication logic.</p>
          </div>
        </div>
        
        <div className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <div className="badge-small" style={{ marginBottom: '12px', display: 'inline-block', padding: '4px 12px', background: 'rgba(16,185,129,0.1)', color: '#10b981', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(16,185,129,0.2)' }}>LOGISTICS</div>
            <h3>Logi-Chain Predictor</h3>
            <p>ML-driven demand forecasting and warehouse throughput optimization. Seamlessly integrates with Manhattan and Blue Yonder WMS platforms.</p>
          </div>
        </div>

        <div className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <div className="badge-small" style={{ marginBottom: '12px', display: 'inline-block', padding: '4px 12px', background: 'rgba(20,93,209,0.1)', color: '#145DD1', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(20,93,209,0.2)' }}>FINTECH</div>
            <h3>ISO 20022 Schema-Gen</h3>
            <p>Accelerate your migration to modern payment standards. Automatically map legacy flat-file formats to complex ISO 20022 XML structures with 99.9% accuracy.</p>
          </div>
        </div>
      </div>
      
      <div className={pageStyles.newsletterSection} style={{ marginTop: '80px', borderRadius: '24px', border: '1px solid var(--border-subtle)', padding: '60px' }}>
        <h2>Strategic Access</h2>
        <p>We selectively partner with forward-thinking firms to pilot our latest AI infrastructure.</p>
        <form className={pageStyles.subscribeForm}>
          <input type="email" placeholder="Your work email" required />
          <button type="submit" className={pageStyles.subscribeBtn}>Request Access</button>
        </form>
      </div>
    </div>
  );
}
