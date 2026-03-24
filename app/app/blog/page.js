"use client";

import styles from "./blog.module.css";
import Link from "next/link";
import { useState } from "react";

const blogPosts = [
  {
    title: "Clinical Data Auditing: The ISO 22772 Playbook",
    subtitle: "How we're ensuring 99.9% uptime for automated audit logs in major clinics.",
    slug: "iso-22772-clinical-auditing",
    category: "Healthcare"
  },
  {
    title: "The EHR Interoperability Gap: Why FHIR is Not Enough",
    subtitle: "Navigating the complexities of legacy system data mapping in 2026.",
    slug: "ehr-interoperability-gap",
    category: "Healthcare"
  },
  {
    title: "Predicting Port Congestion with Logis-Chain AI",
    subtitle: "Scaling to 10M packages with real-time forecasters and deep SCM integration.",
    slug: "logis-chain-ai-congestion",
    category: "Logistics"
  },
  {
    title: "Solving Last-Mile Delivery with Autonomous Drone Hubs",
    subtitle: "How localized micro-fulfillment is cutting delivery costs by 40%.",
    slug: "last-mile-drone-hubs",
    category: "Logistics"
  },
  {
    title: "The ISO 20022 Migration Workbook",
    subtitle: "A step-by-step framework for mid-sized banks transitioning to modern instant settlement.",
    slug: "iso-20022-migration-workbook",
    category: "Banking"
  },
  {
    title: "CBDCs: The Future of Sovereign Digital Currency",
    subtitle: "How central banks are re-imagining the global ledger for the next decade.",
    slug: "cbdcs-future-central-banking",
    category: "Banking"
  },
  {
    title: "Building the Med-Audit AI Governance Layer",
    subtitle: "Why automated HIPAA compliance is the only way to scale clinical operations.",
    slug: "med-audit-governance-layer",
    category: "AI Strategy"
  },
  {
    title: "Scaling Solo-Founders with AI Autonomous Agents",
    subtitle: "How the next billion-dollar company will be built by a team of one.",
    slug: "scaling-solo-founders-ai",
    category: "AI Strategy"
  },
  {
    title: "The 0 to $1M Content Engine for Vertical SaaS",
    subtitle: "Building a high-impact distribution channel without a massive marketing budget.",
    slug: "zero-to-1m-content-engine",
    category: "Growth"
  },
  {
    title: "Vertical SaaS: Why Narrow is the New Broad",
    subtitle: "How focusing on niche industries like Logistics leads to higher LTV.",
    slug: "vertical-saas-advantage",
    category: "Growth"
  }
];

const categoryDescriptions = {
  All: "Strategic insights across Healthcare, Logistics, Banking, and AI Growth.",
  Healthcare: "Building traceable, interoperable, and secure clinical systems for the next generation of patient care.",
  Logistics: "Orchestrating complex global supply chains with real-time AI and autonomous logistics frameworks.",
  Banking: "Modernizing global financial infrastructure through ISO 20022 migration and CBDC readiness.",
  "AI Strategy": "Implementing governance and orchestration layers to scale solo-founders and enterprise AI.",
  Growth: "Developing high-impact distribution engines and vertical SaaS models for niche industry dominance."
};

export default function Blog() {
  const categories = ["All", "Healthcare", "Logistics", "Banking", "AI Strategy", "Growth"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className={styles.blogContainer}>
      <div className={styles.titleWrapper}>
        <h1 className={styles.pageTitle}>Blog</h1>
      </div>

      <div className={styles.filterBar}>
        {categories.map((cat) => (
          <button 
            key={cat} 
            className={`${styles.filterBtn} ${activeCategory === cat ? styles.active : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.blogLayout}>
        {/* Main Content: Post List */}
        <div className={styles.postList}>
          <div className={styles.domainOverview}>
            <p>{categoryDescriptions[activeCategory]}</p>
          </div>
          
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <article key={post.slug} className={styles.postCard}>
                <span className={styles.categoryLabel}>{post.category}</span>
                <Link href={`/blog/${post.slug}`} className={styles.postTitle}>
                  <h2>{post.title}</h2>
                </Link>
                <p className={styles.postExcerpt}>{post.subtitle}</p>
              </article>
            ))
          ) : (
            <p style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
              No posts found in this category yet. Stay tuned!
            </p>
          )}
        </div>

        {/* Sidebar: Newsletter */}
        <aside className={styles.sidebar}>
          <p className={styles.sidebarTitle}>
            Want more insights, faster, straight to <strong>your inbox?</strong>
          </p>
          <form className={styles.sidebarForm}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className={styles.sidebarInput}
            />
            <button type="submit" className={styles.sidebarBtn}>Subscribe</button>
          </form>
          <div className={styles.sidebarStats}>
            <p><strong>2122+</strong> Free ideas given since 2020.</p>
            <p style={{ marginTop: '12px', color: '#666', fontSize: '0.85rem' }}>
              Join <strong>147,135+</strong> to get your creative juices flowing.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
