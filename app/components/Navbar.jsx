"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

const navLinks = [
  { name: "About Me", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Training", href: "/training" },
  { name: "Projects", href: "/projects" },
  { name: "YouTube", href: "/youtube" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.brand}>
          <div style={{ width: "145px", height: "auto", display: "flex", alignItems: "center" }}>
            <img 
              decoding="auto" 
              width="820" 
              height="200" 
              sizes="145px" 
              srcSet="https://framerusercontent.com/images/OlrLNwWT3L4mrmxK3YQCWtuyK8.png?scale-down-to=512 512w, https://framerusercontent.com/images/OlrLNwWT3L4mrmxK3YQCWtuyK8.png 820w" 
              src="https://framerusercontent.com/images/OlrLNwWT3L4mrmxK3YQCWtuyK8.png?scale-down-to=512" 
              alt="THE MAHASA" 
              style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center center", objectFit: "cover" }} 
            />
          </div>
        </Link>

        <div className={`${styles.navLinks} ${mobileOpen ? styles.open : ""}`}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={styles.navLink}
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/saas"
            className="btn-primary"
            onClick={() => setMobileOpen(false)}
          >
            Join Waitlist
          </Link>
        </div>

        <button
          className={styles.mobileMenuBtn}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
    </nav>
  );
}
