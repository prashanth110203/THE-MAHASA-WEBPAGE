import Link from "next/link";
import styles from "../domain.module.css";

export const metadata = {
  title: "Banking Domain Training | THE MAHASA",
  description:
    "Master the Banking and Financial Services domain — from core banking systems and payments to risk, compliance, and API-driven digital banking.",
};

const highlights = [
  { icon: "💸", title: "Scale", desc: "$25+ Trillion Industry" },
  { icon: "🏦", title: "Core Areas", desc: "Retail · Corporate · Investment" },
  { icon: "🔐", title: "Security", desc: "KYC, AML & Fraud Prevention" },
  { icon: "⚡", title: "Innovation", desc: "Fintech & Open Banking APIs" },
];

const topics = [
  {
    number: "01",
    title: "Core Banking Systems",
    description:
      "The central nervous system of a bank. Core banking platforms process daily transactions, post updates to accounts, and maintain financial records.",
    items: [
      "Retail vs. Corporate banking workflows",
      "Ledger management and reconciliation",
      "Deposits, Loans, and Mortgages",
      "Major platforms (Finacle, Temenos, Flexcube)",
      "End-of-day (EOD) processing",
    ],
    color: "#145DD1",
  },
  {
    number: "02",
    title: "Payment Systems & Processing",
    description:
      "Understanding how money moves domestically and internationally is critical for modern financial applications and banking integrations.",
    items: [
      "Payment clearing and settlement networks",
      "Domestic systems (ACH, RTGS, NEFT, UPI)",
      "Cross-border payments (SWIFT, ISO 20022)",
      "Card networks (Visa, Mastercard)",
      "Real-time payments (RTP)",
    ],
    color: "#145DD1",
  },
  {
    number: "03",
    title: "Risk Management",
    description:
      "Financial institutions must meticulously manage risk to remain stable. IT systems play a huge role in assessing, modeling, and mitigating risk.",
    items: [
      "Credit risk scoring & assessment",
      "Market risk and liquidity risk",
      "Operational risk management",
      "Fraud detection heuristics modeling",
      "Stress testing frameworks",
    ],
    color: "#145DD1",
  },
  {
    number: "04",
    title: "Regulatory Compliance",
    description:
      "Banking is one of the most heavily regulated industries. Compliance ensures banks meet the legal and operational standards set by central authorities.",
    items: [
      "Basel III/IV capital adequacy",
      "Know Your Customer (KYC) onboarding",
      "Anti-Money Laundering (AML) monitoring",
      "Data privacy (GDPR, GLBA)",
      "Regulatory reporting (Dodd-Frank, FATCA)",
    ],
    color: "#145DD1",
  },
  {
    number: "05",
    title: "Digital Banking & Omnichannel",
    description:
      "The evolution of customer experience from branches to mobile apps. Digital banking relies heaviliy on microservices and real-time data sync.",
    items: [
      "Mobile and internet banking architecture",
      "User authentication vectors (MFA, Biometrics)",
      "Personal Financial Management (PFM)",
      "Customer 360 view implementations",
      "Chatbots and AI-driven support",
    ],
    color: "#145DD1",
  },
  {
    number: "06",
    title: "Fintech & Open Banking",
    description:
      "The modern paradigm where banks open their data via APIs to third-party providers, fostering deep integration with external fintech solutions.",
    items: [
      "Open Banking architecture (PSD2 compliances)",
      "BaaS (Banking-as-a-Service)",
      "API gateways and developer portals",
      "Integration with payment gateways",
      "Blockchain and digital assets tracking",
    ],
    color: "#145DD1",
  },
];

const modules = [
  {
    num: "M1",
    title: "Introduction to Banking Ecosystem",
    desc: "Sectors of banking, customer lifecycle, and financial products",
    duration: "Week 1",
  },
  {
    num: "M2",
    title: "Core Banking Infrastructure",
    desc: "Ledgers, accounting logic, and daily batch processing",
    duration: "Week 2",
  },
  {
    num: "M3",
    title: "Payments & Standards",
    desc: "Card payments, ACH, SWIFT, and the shift to ISO 20022",
    duration: "Week 3",
  },
  {
    num: "M4",
    title: "Risk, Fraud & Compliance",
    desc: "KYC/AML workflows, regulatory mandates, and risk models",
    duration: "Week 4",
  },
  {
    num: "M5",
    title: "Digital & Open Banking",
    desc: "APIs, microservices, BaaS, and fintech integration strategies",
    duration: "Week 5",
  },
  {
    num: "M6",
    title: "Capstone Project Simulation",
    desc: "Designing an end-to-end robust digital banking feature",
    duration: "Week 6",
  },
];

export default function BankingPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div
          className={styles.heroGlow}
          style={{
            background:
              "radial-gradient(circle, rgba(20,93,209,0.12), transparent 70%)",
          }}
        />
        <div className={styles.heroContent}>
          <span className={styles.badge} style={{ borderColor: "rgba(20,93,209,0.3)", color: "#145DD1", background: "rgba(20,93,209,0.1)" }}>🏦 Banking Domain</span>
          <h1>
            Financial Services{" "}
            <span className="gradient-text" style={{ background: "#145DD1", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Training</span>
          </h1>
          <p>
            Master the high-stakes world of banking and finance — from secure core
            banking infrastructure and cross-border payments to risk mitigation and 
            open banking integrations.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className={`section ${styles.overview}`}>
        <div className="container">
          <div className={styles.overviewGrid}>
            <div className={styles.overviewText}>
              <h2>
                Why <span className="gradient-text" style={{ background: "#145DD1", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Banking</span> Domain
                Knowledge?
              </h2>
              <p>
                The financial services industry relies on exact precision, unparalleled
                security, and high-availability architecture. As banks transition
                to modern cloud-native architectures, the demand for IT professionals
                who understand the underlying domain logic is higher than ever.
              </p>
              <p>
                Knowing a programming language is not enough when processing financial
                transactions. BAs and developers must inherently understand ledgers,
                regulatory compliance, payment clearing protocols, and KYC onboarding
                processes to build solutions that avoid massive financial or legal liabilities.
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
            <span className="label" style={{ color: "#145DD1", borderColor: "rgba(20,93,209,0.3)", background: "rgba(20,93,209,0.08)" }}>Curriculum</span>
            <h2>
              What You&apos;ll <span className="gradient-text" style={{ background: "#145DD1", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Learn</span>
            </h2>
            <p>
              Comprehensive coverage of every aspect of the banking domain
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
            <span className="label" style={{ color: "#145DD1", borderColor: "rgba(20,93,209,0.3)", background: "rgba(20,93,209,0.08)" }}>6-Week Program</span>
            <h2>
              Course <span className="gradient-text" style={{ background: "#145DD1", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Modules</span>
            </h2>
          </div>
          <div className={styles.modulesList}>
            {modules.map((m) => (
              <div key={m.num} className={styles.moduleItem}>
                <span
                  className={styles.moduleNum}
                  style={{ color: "#145DD1" }}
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
              Start Your Banking Domain{" "}
              <span className="gradient-text" style={{ background: "#145DD1", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Journey</span>
            </h2>
            <p>
              Join our 6-week intensive program and become a highly sought-after
              financial services IT specialist.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/training/logistics" className="btn btn-secondary">
                ← Explore Logistics
              </Link>
              <Link href="/training" className="btn btn-primary">
                Back to Training
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
