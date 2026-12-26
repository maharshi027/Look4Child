import React, { useState } from "react";
import logoImg from "../assets/logo.png";
import OnlineDonation from "../components/OnlineDonation";

const navItems = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "programs", label: "Programs" },
  { key: "children", label: "Children" },
  { key: "team", label: "Team" },
  { key: "reports", label: "Reports" },
  { key: "donate", label: "Donate Now" },
  { key: "admin", label: "Admin" },
];

const impactStats = [
  { icon: "🏫", value: "24", label: "Education Centers", bg: "#eff6ff" },
  { icon: "🍱", value: "400K+", label: "Meals Served", bg: "#ecfdf5" },
  { icon: "🩺", value: "6,200+", label: "Health Camps", bg: "#fffbeb" },
  { icon: "👧", value: "8,500+", label: "Children Supported", bg: "#f5f3ff" },
];

const publicHighlights = [
  {
    icon: "📚",
    title: "Learning Access",
    text: "Bridge classes, school readiness, digital literacy, and coaching support that help children stay in school.",
  },
  {
    icon: "🥗",
    title: "Nutrition & Health",
    text: "Tracked midday meals, growth monitoring, immunization drives, and preventive healthcare across every center.",
  },
  {
    icon: "🛡️",
    title: "100% Transparent",
    text: "Instant digital receipts, verified donation certificates, and audit-ready impact tracking for every contributor.",
  },
];

const impactTiers = [
  { amount: 500, label: "Warm meals for a week" },
  { amount: 1000, label: "School kit & books" },
  { amount: 2500, label: "Full month child care" },
];

const programCards = [
  {
    icon: "📘",
    title: "Project JEEVAN",
    tag: "Education",
    text: "Primary schooling support, school kits, learning labs, and re-enrollment assistance for underprivileged girls and boys.",
  },
  {
    icon: "🍎",
    title: "Nutrition Security",
    tag: "Nutrition",
    text: "Daily nutritious midday meals, vitamin supplements, and weekly child growth tracking at each community hub.",
  },
  {
    icon: "🩺",
    title: "Healthcare & Camps",
    tag: "Healthcare",
    text: "Regular doctor visits, dental & vision camps, hygiene kits, and timely medical referrals for families in need.",
  },
];

const childJourney = [
  "Community outreach, registration, and family verification",
  "Baseline education assessment and health screening",
  "Assigned learning center, mentor, and daily nutrition plan",
  "Monthly progress reporting to families and generous donors",
];

const teamRoles = [
  {
    icon: "📋",
    role: "Program Manager",
    desc: "Oversees compliance, donor transparency, budgets, and program delivery across all centers.",
  },
  {
    icon: "🤝",
    role: "Field Coordinator",
    desc: "Tracks daily attendance, school progress, and compassionate family support visits.",
  },
  {
    icon: "🗓️",
    role: "Duty Supervisor",
    desc: "Coordinates teachers, volunteers, shifts, and smooth daily center operations.",
  },
  {
    icon: "💚",
    role: "Child Welfare Lead",
    desc: "Monitors medical reviews, nutrition standards, and child safeguarding policies.",
  },
];

const reportMetrics = [
  { label: "Monthly Active Children", value: "1,240", icon: "👧" },
  { label: "Active Staff & Mentors", value: "38", icon: "🧑‍🏫" },
  { label: "Open Duty Programs", value: "19", icon: "📅" },
  { label: "Donation Receipts Issued", value: "2,846", icon: "📄" },
];

export default function PublicPortal({ activeTab, onNavigate }) {
  const [suggestedAmount, setSuggestedAmount] = useState(null);
  const isActive = (key) => activeTab === key;

  const handleQuickDonate = (amount) => {
    setSuggestedAmount(amount);
    onNavigate("donate");
  };

  const renderPage = () => {
    if (activeTab === "about") {
      return (
        <section className="page-shell fade-in">
          <div className="section-header section-header-left">
            <div className="eyebrow-pill">
              <span className="live-dot" /> About Our Foundation
            </div>
            <h2>About Look4Child</h2>
            <p>
              A child-focused NGO operating community learning hubs, nutrition
              programs, and fully transparent donation workflows since 2010.
            </p>
          </div>
          <div className="portal-grid three-up">
            {publicHighlights.map((item, idx) => (
              <article
                className={`content-card fade-up stagger-${idx + 1}`}
                key={item.title}
              >
                <div className="content-card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="impact-cta-banner fade-up stagger-3">
            <div>
              <h2>Every rupee turns into real hope.</h2>
              <p>
                Join thousands of compassionate donors giving children safe
                classrooms, warm meals, and brighter futures.
              </p>
              <button
                className="btn btn-hope btn-shimmer"
                onClick={() => onNavigate("donate")}
              >
                ❤️ Make a Donation Today
              </button>
            </div>
            <div className="impact-tiers">
              {impactTiers.map((tier) => (
                <button
                  type="button"
                  key={tier.amount}
                  className="impact-tier-card"
                  onClick={() => handleQuickDonate(tier.amount)}
                >
                  <div className="impact-tier-amount">₹{tier.amount}</div>
                  <div className="impact-tier-label">{tier.label}</div>
                </button>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (activeTab === "programs") {
      return (
        <section className="page-shell fade-in" id="core-programs">
          <div className="section-header section-header-left">
            <div className="eyebrow-pill">
              <span className="live-dot" /> Active Initiatives
            </div>
            <h2>Programs &amp; Learning Centers</h2>
            <p>
              Every donation directly powers our education, nutrition, and
              preventive healthcare programs on the ground.
            </p>
          </div>
          <div className="portal-grid three-up">
            {programCards.map((card, idx) => (
              <article
                className={`program-card fade-up stagger-${idx + 1}`}
                key={card.title}
              >
                <div className="program-card-media">{card.icon}</div>
                <div className="program-body">
                  <span className="program-tag">{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "1rem" }}>
            <button
              className="btn btn-primary btn-shimmer"
              onClick={() => onNavigate("donate")}
            >
              Support a Program Now →
            </button>
          </div>
        </section>
      );
    }

    if (activeTab === "children") {
      return (
        <section className="page-shell fade-in">
          <div className="section-header section-header-left">
            <div className="eyebrow-pill">
              <span className="live-dot" /> Safeguarding &amp; Care
            </div>
            <h2>Children Support Journey</h2>
            <p>
              Structured onboarding, health screening, mentorship, and regular
              progress follow-ups for every child we serve.
            </p>
          </div>
          <div className="portal-two-col">
            <div className="content-card large-card fade-up stagger-1">
              <h3>Beneficiary Journey</h3>
              <ul className="timeline-list">
                {childJourney.map((step, index) => (
                  <li key={step}>
                    <span>{index + 1}</span>
                    <div>{step}</div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="content-card large-card highlight-card fade-up stagger-2">
              <div>
                <div className="content-card-icon">💚</div>
                <h3>Safe, Tracked &amp; Accountable</h3>
                <p>
                  Our portal tracks enrollment, guardian details, nutrition
                  milestones, and center placement so every child receives
                  consistent care and every donor sees measurable impact.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <button
                  className="btn btn-hope btn-shimmer"
                  onClick={() => onNavigate("donate")}
                >
                  Sponsor a Child
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => onNavigate("admin")}
                >
                  Open Admin Control
                </button>
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (activeTab === "team") {
      return (
        <section className="page-shell fade-in">
          <div className="section-header section-header-left">
            <div className="eyebrow-pill">
              <span className="live-dot" /> People Behind the Mission
            </div>
            <h2>Our Team &amp; Duty Control</h2>
            <p>
              Dedicated coordinators, teachers, and welfare leads working
              together across 24 community centers.
            </p>
          </div>
          <div className="portal-grid two-up">
            {teamRoles.map((role, idx) => (
              <article
                className={`content-card fade-up stagger-${idx + 1}`}
                key={role.role}
              >
                <div className="content-card-icon">{role.icon}</div>
                <h3>{role.role}</h3>
                <p>{role.desc}</p>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (activeTab === "reports") {
      return (
        <section className="page-shell fade-in">
          <div className="section-header section-header-left">
            <div className="eyebrow-pill">
              <span className="live-dot" /> Verified Accountability
            </div>
            <h2>Transparency Reports</h2>
            <p>
              Clear impact numbers for our donors, community partners, and
              compliance reviews.
            </p>
          </div>
          <div className="portal-grid four-up">
            {reportMetrics.map((metric, idx) => (
              <article
                className={`metric-card compact-metric fade-up stagger-${idx + 1}`}
                key={metric.label}
              >
                <div className="content-card-icon">{metric.icon}</div>
                <p>{metric.label}</p>
                <h3>{metric.value}</h3>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (activeTab === "donate") {
      return (
        <section className="page-shell fade-in">
          <div className="donation-page-container">
            <div className="donation-info fade-up stagger-1">
              <div className="eyebrow-pill">
                <span className="live-dot" /> Instant Receipt &amp; Certificate
              </div>
              <h2>
                Your kindness builds{" "}
                <span className="gradient-text">brighter futures</span>
              </h2>
              <p>
                Every contribution is safely encrypted, tracked end-to-end, and
                immediately acknowledged with an official receipt and
                personalized certificate.
              </p>
              <ul className="info-bullet-list">
                <li>
                  <span className="info-bullet-icon">✓</span>
                  Secure Razorpay checkout (UPI, Cards, NetBanking)
                </li>
                <li>
                  <span className="info-bullet-icon">✓</span>
                  Instant downloadable certificate &amp; official receipt
                </li>
                <li>
                  <span className="info-bullet-icon">✓</span>
                  Email confirmation sent straight to your inbox
                </li>
                <li>
                  <span className="info-bullet-icon">✓</span>
                  100% auditable impact tracked by Look4Child Foundation
                </li>
              </ul>

              <div className="tax-badge">
                <span className="tax-badge-icon">🛡️</span>
                <div className="tax-badge-text">
                  <h4>Registered &amp; Compliant NGO</h4>
                  <p>
                    PAN: AAAAL4939Q • Reg No. S/68593/2010 • Societies
                    Registration Act XXI of 1860.
                  </p>
                </div>
              </div>

              <div className="trust-mini-grid">
                <div className="trust-mini-card">
                  <strong>8,500+</strong>
                  <span>Lives Touched</span>
                </div>
                <div className="trust-mini-card">
                  <strong>24</strong>
                  <span>Active Centers</span>
                </div>
                <div className="trust-mini-card">
                  <strong>256-bit</strong>
                  <span>SSL Secured</span>
                </div>
              </div>
            </div>

            <div className="fade-up stagger-2">
              <OnlineDonation initialAmount={suggestedAmount} />
            </div>
          </div>
        </section>
      );
    }

    return (
      <>
        <section className="hero">
          <div className="hero-content fade-up">
            <div className="eyebrow-pill">
              <span className="live-dot" /> Look For Child Foundation • Since 2010
            </div>
            <h2>
              Give every child a{" "}
              <span className="gradient-text">brighter, safer</span> tomorrow.
            </h2>
            <p>
              Look4Child empowers underprivileged children with quality
              education, warm nutritious meals, and compassionate healthcare —
              with instant receipts and transparent reporting for every donor.
            </p>
            <div className="hero-buttons">
              <button
                className="btn btn-primary btn-shimmer"
                onClick={() => onNavigate("donate")}
              >
                ❤️ Support a Child Today
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => onNavigate("programs")}
              >
                Explore Programs
              </button>
            </div>
            <div className="hero-trust-row">
              <div className="hero-trust-item">
                <span>✓</span> Verified NGO
              </div>
              <div className="hero-trust-item">
                <span>✓</span> Instant Certificate
              </div>
              <div className="hero-trust-item">
                <span>✓</span> Secure Razorpay Gateway
              </div>
            </div>
          </div>

          <div className="hero-image-container scale-in stagger-2">
            <div className="hero-floating-chip">
              <span className="live-dot" /> Instant Receipt Ready
            </div>
            <div className="hero-backdrop-gradient">
              <div className="glass-panel-accent" />
              <div className="hero-gradient-content">
                <span className="hero-gradient-emoji">📚🎒💚</span>
                <h3>Project JEEVAN</h3>
                <p>
                  Building classrooms, serving meals, and unlocking potential
                  across 24 community learning centers.
                </p>
                <div className="hero-goal-card">
                  <div className="hero-goal-top">
                    <span>2026 Education Drive</span>
                    <span>78% Reached</span>
                  </div>
                  <div className="hero-goal-track">
                    <div className="hero-goal-fill" style={{ width: "78%" }} />
                  </div>
                  <div className="hero-goal-bottom">
                    <span>1,240 active learners</span>
                    <span>Join our donors</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-badge">
              <div className="hero-badge-number">8,500+</div>
              <div className="hero-badge-text">
                Children Empowered <br />&amp; Educated
              </div>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {impactStats.map((stat, idx) => (
            <div
              className={`stat-card fade-up stagger-${idx + 1}`}
              key={stat.label}
            >
              <div
                className="stat-icon-wrap"
                style={{ backgroundColor: stat.bg }}
              >
                {stat.icon}
              </div>
              <div className="stat-number">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </section>

        <div className="section-header fade-up">
          <h2>Why Donors Trust Look4Child</h2>
          <p>
            Every contribution is paired with real-world care and instant
            digital accountability.
          </p>
        </div>

        <section className="portal-grid three-up">
          {publicHighlights.map((item, idx) => (
            <article
              className={`content-card fade-up stagger-${idx + 1}`}
              key={item.title}
            >
              <div className="content-card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </section>

        <section className="impact-cta-banner fade-up stagger-2">
          <div>
            <h2>Small kindness creates lifelong change.</h2>
            <p>
              Pick an impact tier below to pre-fill your donation and receive
              your official certificate immediately after checkout.
            </p>
            <button
              className="btn btn-hope btn-shimmer"
              onClick={() => onNavigate("donate")}
            >
              Donate Custom Amount →
            </button>
          </div>
          <div className="impact-tiers">
            {impactTiers.map((tier) => (
              <button
                type="button"
                key={tier.amount}
                className="impact-tier-card"
                onClick={() => handleQuickDonate(tier.amount)}
              >
                <div className="impact-tier-amount">₹{tier.amount}</div>
                <div className="impact-tier-label">{tier.label}</div>
              </button>
            ))}
          </div>
        </section>
      </>
    );
  };

  return (
    <div className="portal-shell">
      <div className="portal-orb portal-orb-blue" aria-hidden="true" />
      <div className="portal-orb portal-orb-green" aria-hidden="true" />
      <header className="site-header">
        <div className="nav-wrapper portal-nav-wrapper">
          <button
            className="logo logo-button"
            onClick={() => onNavigate("home")}
            aria-label="Look For Child Foundation Home"
          >
            <img
              src={logoImg}
              alt="Look For Child Foundation"
              className="logo-img"
            />
          </button>
          <nav className="main-nav" aria-label="Primary">
            <ul>
              {navItems.map((item) => (
                <li key={item.key}>
                  <button
                    className={`nav-btn ${isActive(item.key) ? "active" : ""} ${item.key === "donate" ? "nav-btn-donate btn-shimmer" : ""}`}
                    onClick={() => onNavigate(item.key)}
                  >
                    {item.key === "donate" ? "❤️ " : ""}
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="portal-main">{renderPage()}</main>
    </div>
  );
}
