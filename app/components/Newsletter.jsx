"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import styles from "./Newsletter.module.css";

export default function Newsletter({ variant = "inline" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const pathname = usePathname();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, pathname }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
        // Hide the popup after 5 seconds
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        // Hide the popup after 4 seconds
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const renderToast = () => {
    if (status === "success") {
      return (
        <div className={styles.toastPopup}>
          <div className={styles.toastContent}>
            <span style={{ fontSize: "1.2rem", marginRight: "8px" }}>✅</span>
            <div><strong>Success!</strong> You have been subscribed. Check your inbox.</div>
          </div>
        </div>
      );
    }
    if (status === "error") {
      return (
        <div className={`${styles.toastPopup} ${styles.toastError}`}>
          <div className={styles.toastContent}>
            <span style={{ fontSize: "1.2rem", marginRight: "8px" }}>❌</span>
            <div>Something went wrong. Please try again.</div>
          </div>
        </div>
      );
    }
    return null;
  };

  if (variant === "sidebar") {
    return (
      <aside className={styles.containerSidebar}>
        <form onSubmit={handleSubmit}>
          <p className={styles.sidebarTitle}>
            Want more insights, faster, straight to <strong>your inbox?</strong>
          </p>
          <div className={styles.inputGroup}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className={styles.input}
              required
            />
          </div>
          <button type="submit" disabled={status === "loading"} className={styles.button}>
            {status === "loading" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
        {renderToast()}
        <div className={styles.sidebarStats}>
          <p><strong className={styles.highlightBlue}>2122+</strong> Free ideas given since 2020.</p>
          <p className={styles.subtext}>
            Join <strong className={styles.highlightBlue}>147,135+</strong> to get your creative juices flowing.
          </p>
        </div>
      </aside>
    );
  }

  if (variant === "article") {
    return (
      <div className={styles.containerArticle}>
        <form onSubmit={handleSubmit} className={styles.flexForm}>
          <p className={styles.articleTitle}>
            Liked this deep dive? <strong>Join the newsletter.</strong>
          </p>
          <div className={styles.inputGroup}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className={styles.input}
              required
            />
          </div>
          <button type="submit" disabled={status === "loading"} className={styles.button}>
            {status === "loading" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
        {renderToast()}
      </div>
    );
  }

  // Default: inline
  return (
    <div className={styles.containerInline}>
      <p className={styles.inlineTitle}>
        You can subscribe below to get access to <strong>THE MAHASHA Letter</strong>
      </p>
      <form onSubmit={handleSubmit} className={styles.inlineForm}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={styles.inputInline}
          required
        />
        <button type="submit" disabled={status === "loading"} className={styles.buttonInline}>
          {status === "loading" ? "..." : "Subscribe"}
        </button>
      </form>
      {renderToast()}
      <div className={styles.inlineStats}>
        <strong className={styles.highlightBlue}>500+</strong> career-defining frameworks shared since 2022
      </div>
    </div>
  );
}
