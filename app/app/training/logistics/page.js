import Link from "next/link";
import styles from "../domain.module.css";

export const metadata = {
  title: "Logistics Domain Training | THE MAHASA",
  description:
    "Master the Logistics and Supply Chain domain — from warehouse operations and inventory management to TMS, last-mile delivery, and global trade compliance.",
};

const highlights = [
  { icon: "🌍", title: "Global Scale", desc: "$10 Trillion Industry" },
  { icon: "📦", title: "Core Pillars", desc: "Warehouse · Transport · Inventory" },
  { icon: "🛡️", title: "Compliance", desc: "Customs & Trade Regulations" },
  { icon: "💻", title: "IT Systems", desc: "WMS, TMS, ERP Integrations" },
];

const topics = [
  {
    number: "01",
    title: "Supply Chain Management (SCM)",
    description:
      "Understanding the end-to-end supply chain is foundational. We cover the entire product lifecycle from raw material sourcing to the final consumer delivery.",
    items: [
      "End-to-end supply chain visibility",
      "Demand forecasting & planning",
      "Procurement & sourcing strategies",
      "Supply chain optimization APIs",
      "Sustainability in SCM",
    ],
    color: "#10b981", // green gradient match
  },
  {
    number: "02",
    title: "Warehouse & Inventory",
    description:
      "Warehouse Management Systems (WMS) control the movement and storage of materials within a warehouse and process the associated transactions.",
    items: [
      "Inbound & Outbound operations",
      "Inventory optimization models",
      "Cross-docking operations",
      "WMS integrations (Manhattan, Blue Yonder)",
      "Automated storage & retrieval (ASRS)",
    ],
    color: "#059669",
  },
  {
    number: "03",
    title: "Transportation Management (TMS)",
    description:
      "TMS solutions plan, execute, and optimize the physical movement of goods, encompassing route planning, carrier selection, and freight auditing.",
    items: [
      "TL, LTL, and Parcel shipping",
      "Route optimization algorithms",
      "Carrier selection & rate management",
      "Freight auditing & billing",
      "EDI in transportation (204, 210, 214)",
    ],
    color: "#047857",
  },
  {
    number: "04",
    title: "Last-Mile Delivery",
    description:
      "The final and most expensive leg of the supply chain. Understanding last-mile complexities is critical in the modern e-commerce landscape.",
    items: [
      "Dynamic routing & dispatch",
      "Proof of Delivery (POD) systems",
      "Crowdsourced delivery models",
      "Reverse logistics (returns management)",
      "Customer transparency platforms",
    ],
    color: "#059669",
  },
  {
    number: "05",
    title: "E-Commerce Logistics",
    description:
      "The unique challenges of omnichannel retail require sophisticated IT infrastructure linking digital storefronts with physical fulfillment.",
    items: [
      "Omnichannel fulfillment strategies",
      "Order Management Systems (OMS)",
      "Real-time inventory syncing",
      "Drop-shipping workflows",
      "3PL (Third-Party Logistics) integration",
    ],
    color: "#10b981",
  },
  {
    number: "06",
    title: "Trade & Customs Compliance",
    description:
      "Global logistics involves crossing borders, which requires strict adherence to customs regulations, tariffs, and international trade laws.",
    items: [
      "Import/Export documentation",
      "Harmonized System (HS) codes",
      "Tariffs and duties calculation",
      "Restricted party screening",
      "Integration with customs APIs",
    ],
    color: "#059669",
  },
];

const modules = [
  {
    num: "M1",
    title: "Supply Chain Fundamentals",
    desc: "Overview of global logistics, key stakeholders, and workflows",
    duration: "Week 1",
  },
  {
    num: "M2",
    title: "Warehouse Operations & WMS",
    desc: "Inventory tracking, put-away, picking, and packing processes",
    duration: "Week 2",
  },
  {
    num: "M3",
    title: "Transportation & TMS Integration",
    desc: "Routing, carrier negotiation, and freight management",
    duration: "Week 3",
  },
  {
    num: "M4",
    title: "E-Commerce & Last-Mile Delivery",
    desc: "Omnichannel strategy, OMS, and localized fulfillment",
    duration: "Week 4",
  },
  {
    num: "M5",
    title: "Logistics Data & EDI Standards",
    desc: "B2B integration, EDI 200 series, and API connectivity",
    duration: "Week 5",
  },
  {
    num: "M6",
    title: "Capstone & Real-World Simulation",
    desc: "Solving a realistic supply chain optimization project",
    duration: "Week 6",
  },
];

export default function LogisticsPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div
          className={styles.heroGlow}
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.12), transparent 70%)",
          }}
        />
        <div className={styles.heroContent}>
          <span className={styles.badge}>🚛 Logistics Domain</span>
          <h1>
            Logistics & SCM{" "}
            <span className="gradient-text" style={{ background: "var(--gradient-green)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Training</span>
          </h1>
          <p>
            Master the multi-trillion dollar global logistics ecosystem — from
            warehouse optimization and transportation management to omnichannel
            fulfillment and e-commerce supply chains.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className={`section ${styles.overview}`}>
        <div className="container">
          <div className={styles.overviewGrid}>
            <div className={styles.overviewText}>
              <h2>
                Why <span className="gradient-text" style={{ background: "var(--gradient-green)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Logistics</span> Domain
                Knowledge?
              </h2>
              <p>
                In today&apos;s hyper-connected world, the logistics and supply chain
                domain is the backbone of global commerce. The surge in e-commerce,
                omnichannel retail, and rapid fulfillment has driven massive IT
                investments in modernizing supply chains.
              </p>
              <p>
                For IT and BA professionals, deep knowledge of WMS, TMS, Order Management,
                and EDI integration is highly sought after by enterprise retailers, 3PLs,
                and tech innovators. Mastering the logistics flow ensures you can
                effectively optimize business requirements and drive efficiency across
                global operations.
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
            <span className="label" style={{ color: "var(--accent-green)", borderColor: "rgba(16,185,129,0.3)", background: "rgba(16,185,129,0.08)" }}>Curriculum</span>
            <h2>
              What You&apos;ll <span className="gradient-text" style={{ background: "var(--gradient-green)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Learn</span>
            </h2>
            <p>
              Comprehensive coverage of every aspect of the supply chain domain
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
            <span className="label" style={{ color: "var(--accent-green)", borderColor: "rgba(16,185,129,0.3)", background: "rgba(16,185,129,0.08)" }}>6-Week Program</span>
            <h2>
              Course <span className="gradient-text" style={{ background: "var(--gradient-green)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Modules</span>
            </h2>
          </div>
          <div className={styles.modulesList}>
            {modules.map((m) => (
              <div key={m.num} className={styles.moduleItem}>
                <span
                  className={styles.moduleNum}
                  style={{ color: "var(--accent-green)" }}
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
              Start Your Logistics Domain{" "}
              <span className="gradient-text" style={{ background: "var(--gradient-green)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Journey</span>
            </h2>
            <p>
              Join our 6-week intensive program and become a supply chain domain
              expert.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/training/healthcare" className="btn btn-secondary">
                ← Explore Healthcare
              </Link>
              <Link href="/training/banking" className="btn btn-secondary">
                Explore Banking →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
