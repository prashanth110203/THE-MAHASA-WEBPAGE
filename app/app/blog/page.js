"use client";

import styles from "./blog.module.css";
import Link from "next/link";
import { useState } from "react";
import Newsletter from "../../components/Newsletter";


const blogPosts = [
  {
    title: "HL7 v2 Integration in Modern Hybrid Clouds",
    subtitle: "A practical guide to securing legacy clinical message flows in AWS and Azure.",
    slug: "hl7-v2-hybrid-cloud",
    category: "Healthcare",
    subCategory: "HL7"
  },
  {
    title: "FHIR R5 for Patient-Centric App Development",
    subtitle: "Leveraging resources for real-time medication and diagnostic tracking.",
    slug: "fhir-r5-patient-apps",
    category: "Healthcare",
    subCategory: "FHIR"
  },
  {
    title: "Global Interoperability: The XDS vs. FHIR Debate",
    subtitle: "Comparing architectures for large-scale health information exchange.",
    slug: "xds-vs-fhir-interoperability",
    category: "Healthcare",
    subCategory: "Interoperability"
  },
  {
    title: "EHR/EMR UX: Design Patterns for Clinician Efficiency",
    subtitle: "Reducing documentation time through cognitive-load-aware interface design.",
    slug: "ehr-emr-ux-patterns",
    category: "Healthcare",
    subCategory: "EHR/EMR Systems"
  },
  {
    title: "Healthcare Data Exchange: The Future of CDAs",
    subtitle: "Transitioning from document-based exchange to discrete data APIs.",
    slug: "future-of-cda-data-exchange",
    category: "Healthcare",
    subCategory: "Healthcare Data Exchange"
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
  }
];

const categoryDescriptions = {
  All: "Strategic insights across Healthcare, Banking, and AI Strategy.",
  Healthcare: "Building traceable, interoperable, and secure clinical systems for the next generation of patient care.",
  Banking: "Modernizing global financial infrastructure through ISO 20022 migration and CBDC readiness.",
  "AI Strategy": "Implementing governance and orchestration layers to scale solo-founders and enterprise AI."
};

export default function Blog() {
  const categories = ["All", "Healthcare", "Banking", "AI Strategy"];
  const healthcareSubCategories = ["All", "HL7", "FHIR", "Interoperability", "EHR/EMR Systems", "Healthcare Data Exchange"];
  
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSubCategory, setActiveSubCategory] = useState("All");

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setActiveSubCategory("All"); // Reset sub-category when main category changes
  };

  const filteredPosts = blogPosts.filter(post => {
    if (activeCategory === "All") return true;
    if (post.category !== activeCategory) return false;
    if (activeCategory === "Healthcare" && activeSubCategory !== "All") {
      return post.subCategory === activeSubCategory;
    }
    return true;
  });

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
            onClick={() => handleCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {activeCategory === "Healthcare" && (
        <div className={styles.subFilterBar}>
          {healthcareSubCategories.map((sub) => (
            <button 
              key={sub} 
              className={`${styles.subFilterBtn} ${activeSubCategory === sub ? styles.subActive : ''}`}
              onClick={() => setActiveSubCategory(sub)}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      <div className={styles.blogLayout}>
        {/* Main Content: Post List */}
        <div className={styles.postList}>
          <div className={styles.domainOverview}>
            <p>
              {activeCategory === "Healthcare" && activeSubCategory !== "All"
                ? `Deep-dive into ${activeSubCategory} standards and frameworks.`
                : categoryDescriptions[activeCategory]
              }
            </p>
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
          <Newsletter variant="sidebar" />
        </aside>

      </div>
    </div>
  );
}
