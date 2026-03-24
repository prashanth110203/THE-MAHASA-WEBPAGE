import styles from "../blog/blog.module.css";
import pageStyles from "../page.module.css";

export default function Projects() {
  return (
    <div className={styles.blogContainer}>
      <h1 className={styles.pageTitle}>Client <span className="gradient-text">Success Stories</span></h1>
      <p className={styles.postExcerpt} style={{ marginBottom: '40px' }}>
        A showcase of high-performance web applications, design systems, and AI integrations we&apos;ve shipped for our global partners.
      </p>

      <div className={pageStyles.linksList}>
        <div className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <div className="badge-small" style={{ marginBottom: '12px', display: 'inline-block', padding: '4px 12px', background: 'rgba(20,93,209,0.1)', color: '#145DD1', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(20,93,209,0.2)' }}>FINTECH</div>
            <h3>Fintech Dashboard Alpha</h3>
            <p>A high-frequency trading visualization tool built for a Tier-1 investment bank. Features real-time WebSocket data and custom D3.js temporal heatmaps.</p>
          </div>
        </div>

        <div className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <div className="badge-small" style={{ marginBottom: '12px', display: 'inline-block', padding: '4px 12px', background: 'rgba(20,93,209,0.1)', color: '#145DD1', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(20,93,209,0.2)' }}>HEALTHCARE</div>
            <h3>MediConnect Platform</h3>
            <p>A comprehensive patient management system for decentralized clinical trials. Built with Next.js 14 and integrated with HL7 FHIR APIs for interoperability.</p>
          </div>
        </div>

        <div className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <div className="badge-small" style={{ marginBottom: '12px', display: 'inline-block', padding: '4px 12px', background: 'rgba(20,93,209,0.1)', color: '#145DD1', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(20,93,209,0.2)' }}>LOGISTICS</div>
            <h3>LogisTrack Pro</h3>
            <p>Real-time GPS tracking and route optimization for logistics fleets of 500+ vehicles. Reduced operational costs by 18% through AI-driven dispatching.</p>
          </div>
        </div>

        <div className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <div className="badge-small" style={{ marginBottom: '12px', display: 'inline-block', padding: '4px 12px', background: 'rgba(20,93,209,0.1)', color: '#145DD1', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(20,93,209,0.2)' }}>INTEROP</div>
            <h3>Medi-Log Connect</h3>
            <p>An AI-integrated orchestration layer between healthcare providers and specialty logistics for clinical sample transfers with 100% cold-chain compliance.</p>
          </div>
        </div>

        <div className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <div className="badge-small" style={{ marginBottom: '12px', display: 'inline-block', padding: '4px 12px', background: 'rgba(20,93,209,0.1)', color: '#145DD1', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(20,93,209,0.2)' }}>FINTECH</div>
            <h3>SchemaSync ISO20022</h3>
            <p>A real-time data visualizer for B2B payment messages. Mapping legacy flat-file formats to complex ISO 20022 XML structures with near-zero latency.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
