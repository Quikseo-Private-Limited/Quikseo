
import { useState } from "react";
import { Link } from "wouter";
import {
  Users,
  Settings,
  ChartLine,
  Lightbulb,
  Rocket,
  Globe,
  Search,
  Ruler,
  ChartNoAxesCombined,
  Target,
  Clock,
  Zap,
  Handshake,
  Network,
  Gauge,
  Wallet,
  RefreshCw,
} from "lucide-react";

const aboutSideTabs = [
  {
    id: "about-tab1",
    label: "Who We Are",
    icon: Users,
    title: "Who We Are",
    description:
      "We are a results-driven digital agency focused on helping businesses grow online through strategic marketing, creative branding, and innovative web solutions tailored for long-term success.",
    points: [
      { icon: Users, text: "Experienced digital marketing professionals" },
      { icon: Globe, text: "Full-service digital growth solutions" },
      { icon: Lightbulb, text: "Creative and innovative strategies" },
      { icon: ChartLine, text: "Performance-focused execution" },
    ],
  },
  {
    id: "about-tab2",
    label: "Our Process",
    icon: Settings,
    title: "Our Working Process",
    description:
      "We follow a structured process focused on research, strategy, execution, and optimization to ensure every project delivers measurable business results.",
    points: [
      { icon: Search, text: "Business and market analysis" },
      { icon: Ruler, text: "Strategy planning and design" },
      { icon: Settings, text: "Implementation and development" },
      { icon: ChartNoAxesCombined, text: "Performance tracking and optimization" },
      { icon: Rocket, text: "Continuous growth support" },
    ],
  },
  {
    id: "about-tab3",
    label: "Our Strengths",
    icon: ChartLine,
    title: "Our Core Strengths",
    description:
      "Our strengths lie in combining creativity, technology, and data-driven marketing to create impactful digital experiences that drive engagement and conversions.",
    points: [
      { icon: Target, text: "ROI-focused marketing campaigns" },
      { icon: Clock, text: "Efficient project execution" },
      { icon: Zap, text: "Innovative digital solutions" },
      { icon: Handshake, text: "Transparent client communication" },
    ],
  },
  {
    id: "about-tab4",
    label: "Our Strategy",
    icon: Lightbulb,
    title: "Our Growth Strategy",
    description:
      "We create customized growth strategies designed to improve visibility, strengthen brand identity, increase engagement, and maximize long-term business growth.",
    points: [
      {
        icon: Network,
        title: "Strategic Planning:",
        text: "Tailored digital growth roadmaps",
      },
      {
        icon: Gauge,
        title: "Performance Focus:",
        text: "Data-driven optimization strategies",
      },
      {
        icon: Search,
        title: "Market Research:",
        text: "Competitor and audience insights",
      },
      {
        icon: ChartLine,
        title: "Growth Marketing:",
        text: "Scalable lead generation campaigns",
      },
      {
        icon: Users,
        title: "Customer Engagement:",
        text: "Building long-term brand loyalty",
      },
    ],
  },
  {
    id: "about-tab5",
    label: "Business Growth",
    icon: Rocket,
    title: "Helping Businesses Grow",
    description:
      "We help businesses strengthen their online presence, attract more customers, and achieve sustainable growth through innovative digital marketing and web solutions.",
    points: [
      { icon: ChartLine, text: "Improved brand visibility and reach" },
      { icon: Users, text: "Better customer engagement" },
      { icon: Wallet, text: "Higher ROI and lead generation" },
      { icon: RefreshCw, text: "Scalable long-term business growth" },
    ],
  },
];

export default function AboutSideTabs() {
  const [activeTab, setActiveTab] = useState(aboutSideTabs[0].id);

  const activeContent =
    aboutSideTabs.find((tab) => tab.id === activeTab) ?? aboutSideTabs[0];

  return (
    <section className="about-side-tabs-section">
      <div className="about-side-tabs-container">
        <div className="about-side-tabs-grid">

          {/* LEFT TAB NAVIGATION */}
          <div className="about-side-tabs-nav" role="tablist" aria-label="About us sections">
            {aboutSideTabs.map((tab, index) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`nav-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`content-${tab.id}`}
                  className={`about-side-tab-link ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className={`about-side-tab-icon tab-color-${index + 1}`}>
                    <TabIcon size={22} strokeWidth={2} />
                  </span>

                  <span className="about-side-tab-label">
                    {tab.label}
                  </span>

                  <span className="about-side-tab-arrow">→</span>
                </button>
              );
            })}
          </div>

          {/* RIGHT CONTENT */}
          <div
            className="about-side-tabs-content"
            role="tabpanel"
            id={`content-${activeContent.id}`}
            aria-labelledby={`nav-${activeContent.id}`}
            key={activeContent.id}
          >
            <span className="about-side-tabs-eyebrow">
              Discover Our Approach
            </span>

            <h3>{activeContent.title}</h3>

            <p className="about-side-tabs-description">
              {activeContent.description}
            </p>

            <div className="about-side-tabs-divider" />

            {/* Content Points */}
            <ul className="about-side-check-list">
              {activeContent.points.map((point, index) => {
                const PointIcon = point.icon;

                return (
                  <li key={`${activeContent.id}-${index}`}>
                    <span className="about-side-check-badge">
                      <PointIcon size={17} strokeWidth={2.2} />
                    </span>

                    <span>
                    {"title" in point && typeof point.title === "string" && (
                        <strong>{point.title} </strong>
                    )}
                    {point.text}
                    </span>
                  </li>
                );
              })}
            </ul>

            <Link href="/contact" className="about-side-tabs-cta">
              Let's Work Together
              <span aria-hidden="true">→</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
