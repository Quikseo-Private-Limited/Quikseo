import React from "react";
import {
  Search,
  MailOpen,
  PenTool,
  Link2,
  CircleCheck,
  TrendingUp,
  Laptop,
  Store,
  Coins,
  HeartPulse,
  Home,
  Plane,
  GraduationCap,
  Code2,
  Palette,
} from "lucide-react";

import aboutImg from "@assets/generated_images/about-construction.jpg";
import FinalCTA from "./components/FinalCTA";

const processSteps = [
  {
    icon: Search,
    title: "Talent Requirement Analysis",
    description:
      "We understand your business goals, required skills, experience level, and project requirements.",
  },
  {
    icon: MailOpen,
    title: "Candidate Screening",
    description:
      "Our recruitment team evaluates technical skills, communication abilities, and industry expertise.",
  },
  {
    icon: PenTool,
    title: "Interview & Selection",
    description:
      "Review shortlisted candidates and select professionals that best fit your business needs.",
  },
  {
    icon: Link2,
    title: "Onboarding Process",
    description:
      "We ensure a smooth onboarding experience and project handover for immediate productivity.",
  },
  {
    icon: CircleCheck,
    title: "Dedicated Resource Deployment",
    description:
      "Your selected professional works exclusively on your projects as an extension of your team.",
  },
  {
    icon: TrendingUp,
    title: "Ongoing Support & Management",
    description:
      "Receive continuous support, performance monitoring, and resource management assistance.",
  },
];

const resourceCategories = [
  {
    icon: Laptop,
    title: "Web Developers",
    description:
      "Frontend, Backend, Full Stack, WordPress, Shopify and Custom Development.",
  },
  {
    icon: Palette,
    title: "UI/UX Designers",
    description:
      "Website design, app design, wireframes and user experience specialists.",
  },
  {
    icon: Store,
    title: "SEO Experts",
    description:
      "Technical SEO, local SEO, content SEO and link building specialists.",
  },
  {
    icon: Coins,
    title: "Digital Marketers",
    description:
      "PPC, social media marketing, email marketing and growth marketing experts.",
  },
  {
    icon: HeartPulse,
    title: "Content Writers",
    description:
      "SEO content, blogs, website copy and marketing content creation.",
  },
  {
    icon: Home,
    title: "Virtual Assistants",
    description:
      "Administrative support, research, scheduling and business assistance.",
  },
  {
    icon: Plane,
    title: "Graphic Designers",
    description:
      "Travel blogs, tourism websites, hospitality, and destination platforms.",
  },
  {
    icon: GraduationCap,
    title: "Ecommerce Specialists",
    description: "Shopify, WooCommerce, Amazon and ecommerce growth experts.",
  },
];
interface SectionHeadingProps {
  tag: string;
  title: string;
  highlight?: string;
  description?: string;
}
function SectionHeading({
  tag,
  title,
  highlight,
  description,
}: SectionHeadingProps) {
  return (
    <div className="hire-section-heading">
      <span className="hire-section-tag">{tag}</span>
      <h2>
        {title} <span>{highlight}</span>
      </h2>
      <p>{description}</p>
    </div>
  );
}

export const HireFullTimeResource = () => {
  return (
    <>
      <div> 
        <div className="flex flex-col w-full pb-20">
          {/* Hero Banner */}
          <div className="bg-primary pt-24 pb-32 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center" />
            <div className="container relative z-10 mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
                Hire Full-Time Resources
              </h1>
              <p className="text-white/80 max-w-2xl mx-auto text-lg">
                Building trust, delivering excellence, and creating spaces that
                inspire for over a decade.
              </p>
            </div>
          </div>

          <div className="container mx-auto px-4 lg:px-8 -mt-16 relative z-20">
            <div className="bg-white rounded-xl shadow-xl p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/2">
                  <img
                    src={aboutImg}
                    alt="Engineers at construction site"
                    className="rounded-lg shadow-md w-full h-[400px] object-cover"
                  />
                </div>
                <div className="lg:w-1/2">
                  <span className="text-secondary font-semibold tracking-wider uppercase text-sm mb-2 block">
                    Dedicated Resource Hiring Solutions
                  </span>
                  <h2 className="text-3xl font-heading font-bold text-primary mb-6">
                    Hire Dedicated Full-Time Professionals to Accelerate Your
                    Business Growth
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Expand your team with experienced full-time professionals
                    without the challenges of traditional recruitment. We help
                    businesses hire dedicated developers, designers, SEO
                    specialists, digital marketers, content writers, virtual
                    assistants, and other skilled professionals.
                  </p>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Whether you're a startup, agency, ecommerce business, SaaS
                    company, or enterprise organization, our dedicated resource
                    hiring solutions provide reliable talent that works
                    exclusively on your projects and business objectives.
                  </p>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    From screening and onboarding to ongoing support, we handle
                    the entire hiring process so you can focus on growing your
                    business while your dedicated resource delivers results.
                  </p>
                </div>
              </div>
            </div>
          </div>
            <br/>
            <br/>
            <br/>
          

          <section className="hire-resources-section hire-process-section">
            <div className="hire-resources-container">
              <SectionHeading
                tag="OUR HIRE FULL-TIME RESOURCES PROCESS"
                title="Strategic Hire Full-Time Resources Process That"
                highlight="Build Your Dedicated Team With Skilled Professionals"
                description="Our guest posting process is designed to secure high-quality backlinks from trusted websites through manual outreach, premium content creation, and strategic placements that strengthen your SEO performance."
              />

              <div className="hire-process-grid">
                {processSteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <article className="hire-resource-card" key={step.title}>
                      <div className="hire-resource-icon">
                        <Icon size={28} strokeWidth={1.8} />
                      </div>

                      <span className="hire-resource-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <br />
          <br />

          <section className="hire-resources-section hire-categories-section">
            <div className="hire-resources-container">
              <SectionHeading
                tag="NICHE WEBSITE CATEGORIES"
                title="Hire Full Time Resources Placements Across"
                highlight="Hire Dedicated Professionals Across Multiple Specializations"
                description="We provide guest posting opportunities across a wide range of niche-relevant websites and online publications to help businesses build quality backlinks, improve rankings, and reach targeted audiences."
              />

              <div className="hire-categories-grid">
                {resourceCategories.map((category) => {
                  const Icon = category.icon;

                  return (
                    <article
                      className="hire-resource-card hire-category-card"
                      key={category.title}
                    >
                      <div className="hire-resource-icon">
                        <Icon size={28} strokeWidth={1.8} />
                      </div>

                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <FinalCTA />
        </div>
      </div>
    </>
  );
};
