import styles from "../blog/blog.module.css";
import pageStyles from "../page.module.css";

export default function YouTube() {
  return (
    <div className={styles.blogContainer}>
      <h1 className={styles.pageTitle}>YouTube Channel</h1>
      <p className={styles.postExcerpt} style={{ marginBottom: '40px' }}>
        Educational content, industry deep-dives, and career growth frameworks shared weekly.
      </p>

      <div className={pageStyles.linksList}>
        <a href="https://www.youtube.com/@Mahasa1" target="_blank" rel="noopener noreferrer" className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <h3>Healthcare IT Masterclass</h3>
            <p>A 2-hour deep dive into clinical data architecture and interoperability standards.</p>
          </div>
        </a>
        <a href="https://www.youtube.com/@Mahasa1" target="_blank" rel="noopener noreferrer" className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <h3>The Roadmap to Becoming a Logistics expert</h3>
            <p>Everything you need to know to start your career in international shipping and logistics.</p>
          </div>
        </a>
        <a href="https://www.youtube.com/@Mahasa1" target="_blank" rel="noopener noreferrer" className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <h3>AI Governance in Regulated Industries</h3>
            <p>A panel discussion on compliance automation for healthcare and finance.</p>
          </div>
        </a>
        <a href="https://www.youtube.com/@Mahasa1" target="_blank" rel="noopener noreferrer" className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <h3>The ISO 20022 Blueprint</h3>
            <p>A 10-part series on migrating legacy banking cores to modern payment standards.</p>
          </div>
        </a>
        <a href="https://www.youtube.com/@Mahasa1" target="_blank" rel="noopener noreferrer" className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <h3>Healthcare Data Strategy 2026</h3>
            <p>Why FHIR standards are just the beginning of clinical interoperability.</p>
          </div>
        </a>
      </div>
      
      <div className={pageStyles.section} style={{ marginTop: '80px' }}>
        <h2 className={pageStyles.sectionHeader}>Listen to my podcast</h2>
        <div className={pageStyles.pillList}>
          <a href="#" className={pageStyles.pill}>Spotify</a>
          <a href="#" className={pageStyles.pill}>YouTube Music</a>
          <a href="#" className={pageStyles.pill}>Apple Podcasts</a>
        </div>
      </div>
    </div>
  );
}
