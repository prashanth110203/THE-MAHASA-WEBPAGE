import Link from "next/link";
import styles from "./subscribed.module.css";
import Image from "next/image";

export default function SubscribedPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Placeholder image representation matching the mockup */}
        <div className={styles.imagePlaceholder}>
          <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" width="200" height="120">
            <path d="M50 100 Q 100 20 150 100 Q 180 80 180 100" fill="transparent" stroke="#333" strokeWidth="2" strokeLinecap="round" />
            <circle cx="150" cy="100" r="15" fill="none" stroke="#333" strokeWidth="2" />
            <circle cx="50" cy="100" r="30" fill="none" stroke="#333" strokeWidth="2" />
          </svg>
        </div>

        <h1 className={styles.title}>
          Hey there, <span className={styles.highlightPink}>You&apos;re in!</span>
        </h1>
        
        <p className={styles.subtitle}>
          Thank you for subscribing!
          <br /><br />
          Just sent it over! Check your inbox shortly.
        </p>

        <Link href="/" className={styles.homeBtn}>
          back to home
        </Link>
      </div>
    </div>
  );
}
