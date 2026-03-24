import styles from "../blog/blog.module.css";
import pageStyles from "../page.module.css";

export default function Training() {
  return (
    <div className={styles.blogContainer}>
      <h1 className={styles.pageTitle}>Training Guides</h1>
      <p className={styles.postExcerpt} style={{ marginBottom: '40px' }}>
        Step-by-step frameworks to dominate your career in specialized domains.
      </p>

      <div className={pageStyles.linksList}>
        <a href="/training/healthcare" className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <h3>Healthcare Domain Training</h3>
            <p>The definitive guide to clinical data, hospital workflows, and healthcare IT systems.</p>
          </div>
        </a>
        <a href="/training/logistics" className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <h3>Global Logistics & Supply Chain</h3>
            <p>Master the world of shipping, freight forwarding, and warehouse management systems.</p>
          </div>
        </a>
        <a href="/training/banking" className={pageStyles.linkCard}>
          <div className={pageStyles.linkContent}>
            <h3>Modern Core Banking Systems</h3>
            <p>Understand the intersection of finance and technology in the global banking sector.</p>
          </div>
        </a>
      </div>
    </div>
  );
}
