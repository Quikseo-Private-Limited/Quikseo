
import { useState } from "react";
import { Link } from "wouter";
import {
  Users,
  Target,
  Lightbulb,
  TrendingUp,
  Handshake,
  Rocket,
} from "lucide-react";

const aboutTabs = [
  {
    id: "who-we-are",
    label: "Who We Are",
    icon: Users,
    title: "Who We Are",
    description:
      "We are a full-service digital marketing and web solutions agency dedicated to helping businesses grow online. Our team combines creativity, strategy, and technology to deliver measurable results and long-term success.",
    buttonText: "Discover More",
  },
  {
    id: "our-mission",
    label: "Our Mission",
    icon: Target,
    title: "Our Mission",
    description:
      "Our mission is to empower businesses with innovative digital strategies that increase visibility, generate qualified leads, and maximize growth through performance-focused solutions.",
    buttonText: "Our Mission",
  },
  {
    id: "our-expertise",
    label: "Our Expertise",
    icon: Lightbulb,
    title: "Our Expertise",
    description:
      "From SEO and PPC to website design, branding, and development, our team delivers customized digital solutions tailored to your unique business goals and industry needs.",
    buttonText: "Explore Expertise",
  },
  {
    id: "growth-strategy",
    label: "Growth Strategy",
    icon: TrendingUp,
    title: "Growth-Focused Strategies",
    description:
      "We build data-driven marketing strategies designed to improve brand awareness, customer engagement, and conversions while delivering sustainable business growth.",
    buttonText: "Grow With Us",
  },
  {
    id: "why-choose-us",
    label: "Why Choose Us",
    icon: Handshake,
    title: "Why Businesses Choose Us",
    description:
      "Businesses trust us for our transparent communication, proven expertise, creative execution, and commitment to delivering high-quality results that create real business impact.",
    buttonText: "Partner With Us",
  },
  {
    id: "our-vision",
    label: "Our Vision",
    icon: Rocket,
    title: "Our Vision for the Future",
    description:
      "Our vision is to become a trusted global digital partner for businesses by continuously innovating, adapting to market trends, and delivering future-ready digital solutions.",
    buttonText: "Start Your Journey",
  },
];

export default function AboutProcessTabs() {
  const [activeTab, setActiveTab] = useState(aboutTabs[0].id);

  const activeContent =
    aboutTabs.find((tab) => tab.id === activeTab) ?? aboutTabs[0];

  const ActiveIcon = activeContent.icon;

  return (
    <section className="about-process-tabs-section">
      <div className="about-process-tabs-container">

        {/* Tabs Navigation */}
        <div className="about-tabs-navigation" role="tablist" aria-label="About us information">
          {aboutTabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                className={`about-tab-button ${isActive ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <TabIcon size={19} strokeWidth={2} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <div
          className="about-tabs-content"
          role="tabpanel"
          id={`panel-${activeContent.id}`}
          aria-labelledby={`tab-${activeContent.id}`}
          key={activeContent.id}
        >
          <div className="about-tabs-grid">

            {/* Text Content */}
            <div className="about-tab-text">
              <span className="about-tab-eyebrow">
                Discover Our Company
              </span>

              <h3>{activeContent.title}</h3>

              <p>{activeContent.description}</p>

              <Link href="/contact" className="about-tab-cta">
                {activeContent.buttonText}
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Icon Visual */}
            <div className="about-tab-visual">
              <div className="about-tab-icon-circle">
                <ActiveIcon size={76} strokeWidth={1.5} />
              </div>

              <div className="about-tab-visual-decoration decoration-one" />
              <div className="about-tab-visual-decoration decoration-two" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
