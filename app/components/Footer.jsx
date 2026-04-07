import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <h4>Find and follow me over here</h4>
        <ul className={styles.socialList}>
          <li><a href="https://www.youtube.com/@Mahasa1" target="_blank" rel="noopener noreferrer">YouTube</a></li>
          <li><a href="https://www.linkedin.com/company/themahasa" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="https://www.instagram.com/themahasa1/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
        </ul>
        <p className={styles.copyright}>© THE MAHASA {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
