import Link from "next/link";
import styles from "../domain.module.css";

export const metadata = {
  title: "Healthcare Domain Training | THE MAHASA",
  description:
    "Master the US Healthcare domain — payer landscape, claims lifecycle, revenue cycle management, HIPAA, EHR systems, and HL7/FHIR standards.",
};

const highlights = [
  { icon: "💰", title: "$4.5 Trillion", desc: "Annual US Healthcare Spending" },
  { icon: "🏛️", title: "3-Party Model", desc: "Patient · Provider · Payer" },
  { icon: "📋", title: "HIPAA & ACA", desc: "Regulatory Framework" },
  { icon: "🖥️", title: "EHR Systems", desc: "Epic, Cerner, Meditech" },
];

const topics = [
  {
    number: "01",
    title: "US Healthcare System Overview",
    description:
      "The US healthcare system operates as a three-party transaction model — the patient receives care from a provider (hospital, clinic, or physician), and a payer (insurance company or government programme) reimburses the provider for that care.",
    items: [
      "Three-party transaction model",
      "Healthcare delivery ecosystem",
      "Provider types (hospitals, clinics, physicians)",
      "The role of insurance in healthcare",
      "Public vs. private healthcare",
    ],
    color: "#6c5ce7",
  },
  {
    number: "02",
    title: "Payer Types & Insurance",
    description:
      "The payer landscape determines data flows, system integrations, and compliance requirements. Each payer type has distinct IT systems, data formats, and regulatory requirements.",
    items: [
      "Commercial Insurance (private)",
      "Medicare (federal, 65+ and disabled)",
      "Medicaid (state + federal, low-income)",
      "Self-insured Employers",
      "Claims formats: 837/835 EDI transactions",
    ],
    color: "#a855f7",
  },
  {
    number: "03",
    title: "Claims Lifecycle",
    description:
      "The claim lifecycle is the complete journey of a healthcare bill — from the clinical encounter that generates it to the payment (or denial) received by the provider. This is the most critical process for BA professionals.",
    items: [
      "Claim generation from encounter",
      "Claim submission and scrubbing",
      "Adjudication and processing",
      "Payment / denial / appeal",
      "EDI transaction standards",
    ],
    color: "#ec4899",
  },
  {
    number: "04",
    title: "Revenue Cycle Management (RCM)",
    description:
      "RCM encompasses the entire financial lifecycle of a patient encounter — from scheduling and registration through final payment. It is the largest category of healthcare IT project work.",
    items: [
      "Days in Accounts Receivable (AR)",
      "Claim Denial Rate & Clean Claim Rate",
      "Net Collection Rate",
      "First Pass Resolution Rate (FPRR)",
      "End-to-end revenue optimization",
    ],
    color: "#3b82f6",
  },
  {
    number: "05",
    title: "HIPAA & Regulatory Compliance",
    description:
      "Understanding the regulatory framework is essential — HIPAA governs data privacy, ACA drives coverage requirements, and CMS interoperability rules shape system integration.",
    items: [
      "HIPAA Privacy & Security Rules",
      "Affordable Care Act (ACA)",
      "21st Century Cures Act",
      "CMS Interoperability mandates",
      "State-level regulations",
    ],
    color: "#06b6d4",
  },
  {
    number: "06",
    title: "Healthcare IT Systems & EHR",
    description:
      "The US healthcare IT landscape is dominated by a small number of large platforms. Understanding which systems are involved and what each does is foundational domain knowledge.",
    items: [
      "Epic Systems",
      "Oracle Health (Cerner)",
      "Meditech & Allscripts",
      "HL7 and FHIR Standards",
      "Prior Authorization APIs (CMS mandate)",
    ],
    color: "#10b981",
  },
];

const modules = [
  {
    num: "M1",
    title: "Introduction to US Healthcare Ecosystem",
    desc: "System overview, stakeholders, and fundamental concepts",
    duration: "Week 1",
  },
  {
    num: "M2",
    title: "Payer Landscape Deep-Dive",
    desc: "Commercial, Medicare, Medicaid, self-insured employers",
    duration: "Week 2",
  },
  {
    num: "M3",
    title: "Patient Journey & Clinical Workflows",
    desc: "Registration, scheduling, clinical encounters, discharge",
    duration: "Week 3",
  },
  {
    num: "M4",
    title: "Claims Lifecycle & EDI Standards",
    desc: "837/835 transactions, claim adjudication, denials",
    duration: "Week 4",
  },
  {
    num: "M5",
    title: "Revenue Cycle Management (RCM)",
    desc: "End-to-end RCM, KPIs, optimization strategies",
    duration: "Week 5",
  },
  {
    num: "M6",
    title: "Prior Authorization & Utilization Management",
    desc: "Auth workflows, CMS mandates, FHIR APIs",
    duration: "Week 6",
  },
  {
    num: "M7",
    title: "HIPAA, ACA & Regulatory Compliance",
    desc: "Privacy rules, security standards, compliance testing",
    duration: "Week 7",
  },
  {
    num: "M8",
    title: "Capstone Project & Interview Prep",
    desc: "Real-world healthcare IT project simulation",
    duration: "Week 8",
  },
];

export default function HealthcarePage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div
          className={styles.heroGlow}
          style={{
            background:
              "radial-gradient(circle, rgba(108,92,231,0.12), transparent 70%)",
          }}
        />
        <div className={styles.heroContent}>
          <span className={styles.badge}>🏥 Healthcare Domain</span>
          <h1>
            US Healthcare Domain{" "}
            <span className="gradient-text">Training</span>
          </h1>
          <p>
            Master the $4.5 trillion US healthcare ecosystem — from payer types
            and claims processing to HIPAA compliance and EHR platforms. The
            essential domain knowledge for IT and BA professionals.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className={`section ${styles.overview}`}>
        <div className="container">
          <div className={styles.overviewGrid}>
            <div className={styles.overviewText}>
              <h2>
                Why <span className="gradient-text">Healthcare</span> Domain
                Knowledge?
              </h2>
              <p>
                The US healthcare domain is one of the most complex and
                highest-value IT sectors in the world. With $4.5 trillion in
                annual spending and a regulatory framework that drives constant
                IT investment, deep domain knowledge is the primary
                differentiator between a junior resource and a valued domain
                expert.
              </p>
              <p>
                For IT and BA professionals, mastering four core areas is
                essential: the payer landscape (who pays for care), the core
                processes (patient journey, claims, RCM, prior auth), the
                regulatory framework (HIPAA, ACA, 21st Century Cures), and the
                IT systems (EHR platforms, HL7 FHIR, EDI transactions).
              </p>
            </div>
            <div className={styles.overviewHighlights}>
              {highlights.map((h) => (
                <div key={h.title} className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>{h.icon}</span>
                  <h4>{h.title}</h4>
                  <p>{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className={`section ${styles.topicsSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label">Curriculum</span>
            <h2>
              What You&apos;ll <span className="gradient-text">Learn</span>
            </h2>
            <p>
              Comprehensive coverage of every aspect of the US healthcare domain
              relevant to IT professionals.
            </p>
          </div>
          <div className={styles.topicsGrid}>
            {topics.map((topic) => (
              <div key={topic.number} className={styles.topicCard}>
                <span
                  className={styles.topicNumber}
                  style={{
                    background: `${topic.color}20`,
                    color: topic.color,
                  }}
                >
                  {topic.number}
                </span>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <ul className={styles.topicItems}>
                  {topic.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Modules */}
      <section className={`section ${styles.modulesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="label">8-Week Program</span>
            <h2>
              Course <span className="gradient-text">Modules</span>
            </h2>
          </div>
          <div className={styles.modulesList}>
            {modules.map((m) => (
              <div key={m.num} className={styles.moduleItem}>
                <span
                  className={styles.moduleNum}
                  style={{ color: "var(--accent-primary)" }}
                >
                  {m.num}
                </span>
                <div className={styles.moduleInfo}>
                  <h4>{m.title}</h4>
                  <p>{m.desc}</p>
                </div>
                <span className={styles.moduleDuration}>{m.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h2>
              Start Your Healthcare Domain{" "}
              <span className="gradient-text">Journey</span>
            </h2>
            <p>
              Join our 8-week intensive program and become a healthcare domain
              expert.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/training" className="btn btn-primary">
                ← Back to Training
              </Link>
              <Link href="/training/logistics" className="btn btn-secondary">
                Explore Logistics →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
