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
  ShieldCheck,
  Users,
  Award,
  Rocket,
} from "lucide-react";
const aboutImg = "https://quikseo.in/assets/img/all-images/technology-img.png";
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
const benefits = [
  {
    icon: TrendingUp,
    title: "Cost-Effective Hiring",
    description:
      "Reduce recruitment expenses, training costs, and operational overhead while getting access to experienced professionals.",
  },
  {
    icon: Link2,
    title: "Natural Contextual Backlinks",
    description:
      "Earn editorial backlinks placed naturally within high-quality, niche-relevant website content.",
  },
  {
    icon: ShieldCheck,
    title: "Stronger Domain Authority",
    description:
      "Build a powerful backlink profile that strengthens your website authority and trust signals.",
  },
  {
    icon: Users,
    title: "Expanded Brand Reach",
    description:
      "Reach targeted audiences through industry blogs, online publications, and authority websites.",
  },
  {
    icon: Award,
    title: "Improved Brand Credibility",
    description:
      "Get featured on trusted websites that enhance your online reputation and industry credibility.",
  },
  {
    icon: Rocket,
    title: "Long-Term Business Growth",
    description:
      "Build a dedicated team that supports sustainable business growth and long-term project success.",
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
        {/* <div>HireFullTimeResource</div> */}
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
          <section className="w-full py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">

          {/* Content */}
          <div className="lg:col-span-8">
            <div className="service-content">

              <span className="inline-block text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                Premium Dedicated Resource Solutions
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
                Key Benefits of{" "}
                <span className="text-primary">
                  Hiring Full-Time Dedicated Resources
                </span>
              </h2>

              <h4 className="text-xl md:text-2xl font-semibold mb-4">
                Scale Faster With Experienced Professionals
              </h4>

              <p className="text-base leading-7 text-gray-600 mb-8">
                Hiring dedicated full-time resources gives your business
                access to experienced professionals while reducing recruitment
                costs, training time, and operational overhead. Build a
                flexible team that supports long-term business growth and
                project success.
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                {benefits.map((benefit, index) => {
                  const BenefitIcon = benefit.icon;

                  return (
                    <div
                      key={benefit.title}
                      className="flex items-start gap-4 p-5 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300"
                    >
                      {/* Icon */}
                      <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <BenefitIcon size={24} strokeWidth={2} />
                      </div>

                      {/* Content */}
                      <div>
                        <h4 className="text-lg font-semibold mb-2">
                          {benefit.title}
                        </h4>

                        <p className="text-sm leading-6 text-gray-600">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-4">
            <div className="relative flex items-center justify-center">

              <img
                src="https://quikseo.in/assets/img/all-images/hire%20full%20time.png"
                alt="Hire Full Time Dedicated Resources"
                loading="lazy"
                className="relative z-10 w-full max-w-md h-auto object-contain"
              />

              

            </div>
          </div>

        </div>
      </div>
    </section>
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
