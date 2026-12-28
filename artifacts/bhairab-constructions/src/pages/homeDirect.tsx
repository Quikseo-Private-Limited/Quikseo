
import { useState } from "react";
import { Link } from "wouter";
// import { Globe, Building2, Users } from "lucide-react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Coins,
  Globe,
  Layers,
  Lightbulb,
  Link as LinkIcon,
  Mail,
  Menu,
  MessageCircle,
  Monitor,
  MousePointerClick,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  WandSparkles,
  Wrench,
  Zap,
} from "lucide-react";


import {
  FaLeaf,
  FaBuilding,
  FaCar,
  FaBriefcase,
  FaHammer,
  FaShoppingBag,
  FaTooth,
  FaShoppingCart,
  FaGraduationCap,
  FaTshirt,
  FaMoneyBill,
  FaUtensils,
  FaDice,
  FaHeartbeat,
  FaHospital,
  FaShieldAlt,
  FaLaptop,
  FaBalanceScale,
  FaTruck,
  FaIndustry,
  FaFilm,
  FaHandHoldingHeart,
//   FaOilWell,
  FaHome,
  FaDumbbell,
  FaPlane,
} from "react-icons/fa";

const serviceCategories = [
  {
    name: "By service",
    items: [
      "Advertising",
      "App Store Optimization",
      "Brand Strategy",
      "Branding",
      "Content Marketing",
      "Copywriting",
      "Data Analytics",
      "Digital Agencies",
      "Email Marketing",
      "International SEO",
      "Lead Generation",
      "Local SEO",
      "PPC",
      "SEO",
      "Social Media Marketing",
      "UX Design",
      "Web Design",
      "Web Development",
      "WordPress SEO",
      "YouTube SEO",
    ],
  },
{
  name: "By industry",
  items: [
    { name: "Agriculture", icon: FaLeaf },
    { name: "Architecture", icon: FaBuilding },
    { name: "Automotive", icon: FaCar },
    { name: "B2B Services", icon: FaBriefcase },
    { name: "Construction", icon: FaHammer },
    { name: "Consumer Goods", icon: FaShoppingBag },
    { name: "Dental", icon: FaTooth },
    { name: "Ecommerce", icon: FaShoppingCart },
    { name: "Education Institutions", icon: FaGraduationCap },
    { name: "Fashion Retail", icon: FaTshirt },
    { name: "Fintech", icon: FaMoneyBill },
    { name: "Food & Beverages", icon: FaUtensils },
    { name: "Gambling", icon: FaDice },
    { name: "Health & Wellness", icon: FaHeartbeat },
    { name: "Healthcare & Hospital", icon: FaHospital },
    { name: "Insurance", icon: FaShieldAlt },
    { name: "IT", icon: FaLaptop },
    { name: "Legal Services", icon: FaBalanceScale },
    { name: "Logistics", icon: FaTruck },
    { name: "Manufacturing", icon: FaIndustry },
    { name: "Media & Entertainment", icon: FaFilm },
    { name: "Non-profits", icon: FaHandHoldingHeart },
    // { name: "Oil & Gas", icon: FaOilWell },
    { name: "Real Estate", icon: FaHome },
    { name: "Restaurants", icon: FaUtensils },
    { name: "Sports & Fitness", icon: FaDumbbell },
    { name: "Transportation", icon: FaTruck },
    { name: "Travel & Tourism", icon: FaPlane },
  ],
},
  {
  name: "By country",
  items: [
    { name: "India", flag: "https://flagcdn.com/in.svg" },
    { name: "South Korea", flag: "https://flagcdn.com/kr.svg" },
    { name: "United States", flag: "https://flagcdn.com/us.svg" },
    { name: "United Kingdom", flag: "https://flagcdn.com/gb.svg" },
    { name: "Australia", flag: "https://flagcdn.com/au.svg" },
    { name: "Singapore", flag: "https://flagcdn.com/sg.svg" },
    { name: "Canada", flag: "https://flagcdn.com/ca.svg" },
    { name: "Germany", flag: "https://flagcdn.com/de.svg" },
    { name: "New Zealand", flag: "https://flagcdn.com/nz.svg" },
    { name: "France", flag: "https://flagcdn.com/fr.svg" },
    { name: "Brazil", flag: "https://flagcdn.com/br.svg" },
    { name: "Netherlands", flag: "https://flagcdn.com/nl.svg" },
    { name: "Italy", flag: "https://flagcdn.com/it.svg" },
    { name: "Norway", flag: "https://flagcdn.com/no.svg" },
    { name: "Spain", flag: "https://flagcdn.com/es.svg" },
    { name: "Sweden", flag: "https://flagcdn.com/se.svg" },
    { name: "UAE", flag: "https://flagcdn.com/ae.svg" },
  ],
},
  {
    name: "By size",
    items: [
      "Small Business",
      "Growing Businesses",
      "Mid-Market",
      "Enterprise",
    ],
  },
];

const technologyLogos = [
  {
    name: "Ahrefs",
    src: "https://quikseo.in/assets/img/elements/logo/ahref-icon.png",
  },
  {
    name: "SEMrush",
    src: "https://quikseo.in/assets/img/elements/logo/semrush-icon.png",
  },
  {
    name: "Google Ads",
    src: "https://quikseo.in/assets/img/elements/logo/google-ads-icon.png",
  },
  {
    name: "Google Analytics",
    src: "https://quikseo.in/assets/img/elements/logo/google-analytics.png",
  },
  {
    name: "Google Search Console",
    src: "https://quikseo.in/assets/img/elements/logo/google-search-console.png",
  },
  {
    name: "Meta",
    src: "https://quikseo.in/assets/img/elements/logo/meta.png",
  },
  {
    name: "PHP",
    src: "https://quikseo.in/assets/img/elements/logo/php-programming-language-icon.png",
  },
  {
    name: "WordPress",
    src: "https://quikseo.in/assets/img/elements/logo/wordpress-icon.png",
  },
  {
    name: "Shopify",
    src: "https://quikseo.in/assets/img/elements/logo/shopify-icon.png",
  },
  {
    name: "Magento",
    src: "https://quikseo.in/assets/img/elements/logo/magento-icon.png",
  },
  {
    name: "Canva",
    src: "https://quikseo.in/assets/img/elements/logo/canva-icon.png",
  },
];

const serviceGroups = [
  {
    id: "marketing",
    title: "Digital Marketing",
    subtitle: "Growth & Marketing",
    heading: "Digital Marketing Services",
    description:
      "Increase visibility, traffic, conversions, and brand authority with performance-driven digital marketing strategies tailored to your business goals.",
    image: "https://quikseo.in/assets/img/all-images/types-of-digital-marketing.png",
    links: [
      { title: "SEO", icon: Search, href: "/seo-services" },
      {
        title: "Social Media",
        icon: Users,
        href: "/social-media-marketing-services",
      },
      {
        title: "SMM",
        icon: BarChart3,
        href: "/social-media-marketing-services",
      },
      {
        title: "Content Marketing",
        icon: PenTool,
        href: "/content-marketing-strategy-services",
      },
      {
        title: "Link Building",
        icon: LinkIcon,
        href: "/link-building-service",
      },
      {
        title: "Reputation",
        icon: ShieldCheck,
        href: "/online-reputation-management-services",
      },
      {
        title: "CRO",
        icon: TrendingUp,
        href: "/conversion-rate-optimization",
      },
      {
        title: "Guest Posting",
        icon: Mail,
        href: "/guest-posting-services",
      },
      {
        title: "Gambling SEO",
        icon: Target,
        href: "/gambling-seo-services",
      },
      {
        title: "Casino SEO",
        icon: Coins,
        href: "/casino-seo-services",
      },
      {
        title: "PPC Marketing",
        icon: MousePointerClick,
        href: "/ppc-services",
      },
    ],
  },
  {
    id: "design",
    title: "Web Design",
    subtitle: "Creative UI/UX Solutions",
    heading: "Website Design Services",
    description:
      "Build visually engaging, conversion-focused, and responsive websites that deliver outstanding user experiences across all devices.",
    image: "https://quikseo.in/assets/img/all-images/website-design.png",
    links: [
      {
        title: "Website Design",
        icon: Globe,
        href: "/website-design-packages",
      },
      {
        title: "Landing Pages",
        icon: Monitor,
        href: "/landing-pages-design",
      },
      {
        title: "UI/UX Design",
        icon: Layers,
        href: "/ui-ux-design-services-company",
      },
      {
        title: "WordPress",
        icon: Code2,
        href: "/wordpress-website-design-development",
      },
      {
        title: "Mobile Website",
        icon: Smartphone,
        href: "/responsive-web-design-services",
      },
      {
        title: "Ecommerce",
        icon: ShoppingCart,
        href: "/ecommerce-website-design-development",
      },
      {
        title: "CMS Design",
        icon: Layers,
        href: "/cms-website-design-development",
      },
      {
        title: "Casino Website",
        icon: Target,
        href: "/casino-gambling-website-design-services",
      },
      {
        title: "Shopify Store",
        icon: ShoppingCart,
        href: "/shopify-website-design-development",
      },
    ],
  },
  {
    id: "development",
    title: "Development",
    subtitle: "Powerful Development",
    heading: "Website Development Services",
    description:
      "Develop scalable, fast-loading, and secure websites with custom functionality tailored to your business requirements.",
    image: "https://quikseo.in/assets/img/all-images/website-development.png",
    links: [
      {
        title: "Ecommerce Website",
        icon: ShoppingCart,
        href: "/ecommerce-website-design-development",
      },
      {
        title: "CMS Development",
        icon: Layers,
        href: "/cms-website-design-development",
      },
      {
        title: "Mobile Apps",
        icon: Smartphone,
        href: "/mobile-application-development",
      },
      {
        title: "Web Development",
        icon: Code2,
        href: "/php-development",
      },
      {
        title: "PHP Development",
        icon: Code2,
        href: "/php-development",
      },
      {
        title: "ASP.NET",
        icon: Monitor,
        href: "/asp.net-development",
      },
      {
        title: "WordPress Development",
        icon: Globe,
        href: "/wordpress-website-design-development",
      },
      {
        title: "Custom Development",
        icon: Wrench,
        href: "/magento-website-design",
      },
    ],
  },
];

const technologies = [
  {
    name: "WordPress",
    icon: "W",
    description:
      "Custom WordPress website development with SEO-friendly, scalable, and responsive solutions.",
  },
  {
    name: "Shopify",
    icon: "S",
    description:
      "Ecommerce website solutions designed to increase conversions, sales, and customer engagement.",
  },
  {
    name: "React JS",
    icon: "R",
    description:
      "High-performance React applications with modern UI/UX and scalable front-end architecture.",
  },
  {
    name: "Laravel",
    icon: "L",
    description:
      "Secure and scalable Laravel web applications tailored for business growth and performance.",
  },
  {
    name: "PHP Development",
    icon: "P",
    description:
      "Dynamic and feature-rich PHP development solutions for custom websites and web applications.",
  },
  {
    name: "Node.js",
    icon: "N",
    description:
      "Fast and scalable backend development for modern web applications and APIs.",
  },
  {
    name: "WooCommerce",
    icon: "W",
    description:
      "Flexible WooCommerce ecommerce stores optimized for performance, sales, and SEO growth.",
  },
  {
    name: "ASP.NET",
    icon: "A",
    description:
      "Enterprise-grade ASP.NET development solutions built for security, scalability, and reliability.",
  },
];

const processSteps = [
  {
    number: "01",
    subtitle: "Planning & Research",
    title: "Strategy & Business Analysis",
    icon: Lightbulb,
    description:
      "We begin with deep research, business understanding, competitor analysis, keyword planning, and audience targeting to build a strong digital growth roadmap.",
    points: [
      "Market & competitor research",
      "SEO & keyword analysis",
      "Audience targeting strategy",
      "Growth planning & roadmap",
    ],
    image: "https://quikseo.in/assets/img/all-images/process-research.svg",
  },
  {
    number: "02",
    subtitle: "Execution & Optimization",
    title: "Implementation & Campaign Launch",
    icon: Wrench,
    description:
      "After finalizing the strategy, our team executes technical SEO, content optimization, web improvements, and authority-building campaigns for measurable performance.",
    points: [
      "Technical SEO improvements",
      "Content creation & optimization",
      "Link building & outreach",
      "Website performance optimization",
    ],
    image: "https://quikseo.in/assets/img/all-images/process-execution.svg",
  },
  {
    number: "03",
    subtitle: "Reporting & Scaling",
    title: "Analytics, Tracking & Growth",
    icon: TrendingUp,
    description:
      "We monitor rankings, traffic, engagement, and conversions using advanced analytics to refine campaigns and maximize ROI.",
    points: [
      "Keyword & ranking tracking",
      "Traffic & conversion analysis",
      "Monthly reporting & insights",
      "Continuous campaign optimization",
    ],
    image: "https://quikseo.in/assets/img/all-images/process-reporting.svg",
  },
];

const partnerBenefits = [
  {
    title: "Expertise & Experience",
    icon: Award,
    description:
      "Partner with experts who understand search engine algorithms, keyword strategy, and technical optimization. We apply industry best practices to improve your rankings and deliver long-term growth.",
  },
  {
    title: "Cutting-Edge Tools",
    icon: Zap,
    description:
      "We use premium SEO tools for competitor analysis, keyword tracking, performance monitoring, and technical audits, giving your website a competitive advantage.",
  },
  {
    title: "Faster Results",
    icon: Rocket,
    description:
      "With structured strategies and data-driven decisions, we work to accelerate your website's visibility, bringing more qualified visitors and potential customers.",
  },
  {
    title: "Tailored Strategies",
    icon: Target,
    description:
      "Every business is unique. We create personalized SEO strategies based on your industry, competition, and growth objectives to maximize ROI.",
  },
  {
    title: "Ongoing Support",
    icon: MessageCircle,
    description:
      "SEO is not a one-time task. We continuously analyze performance, refine strategies, and adapt to algorithm updates to support consistent improvement.",
  },
];

const packages = [
  {
    title: "SEO Packages",
    description:
      "Enterprise-grade SEO strategies delivering measurable growth and authority.",
    icon: TrendingUp,
    href: "/seo-pricing-plans-packages",
  },
  {
    title: "Local SEO Pricing",
    description:
      "Hyper-targeted local SEO solutions driving qualified nearby customers.",
    icon: Target,
    href: "/local-seo-pricing-plans-packages",
  },
  {
    title: "Social Media Marketing",
    description:
      "Data-driven social campaigns accelerating brand visibility and conversions.",
    icon: Users,
    href: "/social-media-marketing-packages",
  },
  {
    title: "Link Building",
    description:
      "Authoritative link acquisition strategies strengthening search authority.",
    icon: LinkIcon,
    href: "/link-building-packages",
  },
  {
    title: "Guest Posting",
    description:
      "High-impact guest publishing on premium niche publications.",
    icon: PenTool,
    href: "/guest-posting-services",
  },
  {
    title: "Website Design",
    description:
      "Bespoke website designs blending aesthetics, performance, and scalability.",
    icon: Monitor,
    href: "/website-design-packages",
  },
];

const growthBenefits = [
  {
    title: "Increase Online Visibility",
    description:
      "Rank higher on Google and improve your industry presence. We optimize your website with SEO strategies so customers can find your business.",
    icon: Globe,
  },
  {
    title: "Grow Your Customer Base",
    description:
      "We attract targeted, high-intent customers through SEO, PPC, and social media marketing, helping convert visitors into loyal customers.",
    icon: Users,
  },
  {
    title: "Boost Sales & Revenue",
    description:
      "We focus on attracting high-intent users and improving the customer journey to turn more website visits into meaningful enquiries and sales.",
    icon: TrendingUp,
  },
  {
    title: "Transparent Monthly Reporting",
    description:
      "Receive reports showing rankings, traffic, leads, and next-step strategies with clear insights and performance transparency.",
    icon: BarChart3,
  },
  {
    title: "A True Growth Partner",
    description:
      "We work as an extension of your team, offering communication, strategic planning, and dedicated support focused on business growth.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Advanced Strategies",
    description:
      "We use industry-tested SEO frameworks, advanced tools, and continuous optimization to support sustainable long-term growth.",
    icon: Zap,
  },
];

const industries = [
  {
    title: "Ecommerce Businesses",
    description:
      "Increase product visibility, sales, and customer engagement with ecommerce marketing strategies.",
    icon: ShoppingCart,
  },
  {
    title: "Local Businesses",
    description:
      "Drive local traffic, leads, and customer inquiries with targeted local SEO and advertising.",
    icon: Building2,
  },
  {
    title: "SaaS Companies",
    description:
      "Generate qualified leads and improve online authority with strategic SEO and content marketing.",
    icon: Monitor,
  },
  {
    title: "Healthcare Brands",
    description:
      "Build trust, increase patient inquiries, and strengthen online visibility for healthcare services.",
    icon: Activity,
  },
  {
    title: "Real Estate Companies",
    description:
      "Attract property buyers and investors through SEO, paid ads, and social media campaigns.",
    icon: Building2,
  },
  {
    title: "Education Industry",
    description:
      "Promote courses, institutes, and training programs with targeted digital marketing strategies.",
    icon: Lightbulb,
  },
  {
    title: "Travel & Hospitality",
    description:
      "Increase bookings, customer engagement, and online reach through effective marketing campaigns.",
    icon: Globe,
  },
  {
    title: "Corporate Enterprises",
    description:
      "Strengthen brand authority and generate business growth with enterprise-level marketing solutions.",
    icon: BriefcaseBusiness,
  },
];

const awards = [
  "https://quikseo.in/assets/img/all-images/new-img/others-img1-h20.png",
  "https://quikseo.in/assets/img/all-images/new-img/others-img1-h14.png",
  "https://quikseo.in/assets/img/all-images/new-img/others-img1-h15.png",
  "https://quikseo.in/assets/img/all-images/new-img/others-img1-h21.png",
  "https://quikseo.in/assets/img/all-images/new-img/others-img1-h18.png",
  "https://quikseo.in/assets/img/all-images/new-img/others-img1-h19.png",
];

const stats = [
  {
    title: "REVENUE GROWTH",
    value: "Up to 5X",
    description: "Scalable organic and paid acquisition systems",
    icon: TrendingUp,
  },
  {
    title: "LEAD GENERATION",
    value: "3X Increase",
    description: "High-intent traffic converted into qualified leads",
    icon: Users,
  },
  {
    title: "CONVERSION OPTIMIZATION",
    value: "2X Improvement",
    description: "Optimized funnels and performance-driven UX",
    icon: Activity,
  },
  {
    title: "BRAND VISIBILITY",
    value: "10X Reach",
    description: "Stronger digital presence across search & social",
    icon: Globe,
  },
];

const categoryIcon = [
  Search,
  ShoppingCart,
  Lightbulb,
  Award,
  PenTool,
  Mail,
  BarChart3,
  BriefcaseBusiness,
  Mail,
  Globe,
  Target,
  Target,
  Coins,
  Search,
  Users,
  Layers,
  Monitor,
  Code2,
  Globe,
  Rocket,
];

const SectionHeading = ({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}) => (
  <div className="mx-auto mb-12 max-w-3xl text-center">
    <span className="mb-4 inline-block rounded-full bg-purple-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-purple-700">
      {eyebrow}
    </span>
    <h2 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl lg:text-5xl">
      {title}{" "}
      {highlight && (
        <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
          {highlight}
        </span>
      )}
    </h2>
    {description && (
      <p className="mt-5 text-base leading-8 text-slate-600">
        {description}
      </p>
    )}
  </div>
); 
type CountryItem = {
  name: string;
  flag: string;
};

type IndustryItem = {
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
};

type CategoryItem = string | CountryItem | IndustryItem;

type ServiceCategory = {
  name: string;
  items: CategoryItem[];
};

export const HomeDirect = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeService, setActiveService] = useState("marketing");

  const [auditForm, setAuditForm] = useState({
    website: "",
    email: "",
  });

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
  });

  const [formMessage, setFormMessage] = useState("");

  const handleAuditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `Website Audit Request\nWebsite: ${auditForm.website}\nEmail: ${auditForm.email}`;

    window.location.href = `mailto:info@example.com?subject=${encodeURIComponent(
      "Website Audit Request"
    )}&body=${encodeURIComponent(message)}`;
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `Name: ${contactForm.name}\nEmail: ${contactForm.email}\nPhone: ${contactForm.phone}\nWebsite: ${contactForm.website}`;

    window.location.href = `mailto:info@example.com?subject=${encodeURIComponent(
      "Growth Strategy Request"
    )}&body=${encodeURIComponent(message)}`;

    setFormMessage("Your email application is opening.");
  };

  const selectedService = serviceGroups.find(
    (service) => service.id === activeService
  );

  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* ================= HERO SECTION ================= */}
      <section
        id="main-content"
        className="relative overflow-hidden bg-gradient-to-br from-[#100b2c] via-[#241044] to-[#40116b] px-5 py-24 text-center text-white md:py-32"
      >
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-purple-500/20 blur-[100px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-pink-500/20 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-purple-100 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Top rated performance & growth marketing agency in India
          </div>

          <h2 className="text-4xl font-black leading-[1.15] tracking-tight md:text-6xl lg:text-7xl">
            Grow Your Business
            <br />
            With{" "}
            <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-yellow-300 bg-clip-text text-transparent">
              AI-Powered
            </span>
            <br />
            Marketing
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-purple-100/80 md:text-lg">
            QuikSEO combines search engine optimization, paid campaigns and web
            development to help businesses in India reach the right customers
            and turn attention into enquiries.
          </p>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              ["1600+", "Businesses scaled"],
              ["15+ years", "Marketing experience"],
              ["94%", "Client retention"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <div className="text-3xl font-extrabold text-white md:text-4xl">
                  {value}
                </div>
                <div className="mt-2 text-sm text-purple-200">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 text-sm font-semibold text-purple-100 sm:flex-row">
            <span className="flex items-center justify-center gap-2">
              <Bot size={18} className="text-pink-300" />
              Effective AEO & GEO Strategy
            </span>
            <span className="hidden text-purple-400 sm:block">|</span>
            <span className="flex items-center justify-center gap-2">
              <TrendingUp size={18} className="text-pink-300" />
              Growth-Focused AI Search Marketing
            </span>
          </div>

          <form
            onSubmit={handleAuditSubmit}
            className="mx-auto mt-12 grid max-w-4xl gap-3 rounded-2xl bg-white p-3 shadow-2xl md:grid-cols-[1fr_1fr_auto]"
          >
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4">
              <LinkIcon className="text-purple-600" size={19} />
              <input
                type="url"
                required
                placeholder="https://yourwebsite.com"
                value={auditForm.website}
                onChange={(e) =>
                  setAuditForm({
                    ...auditForm,
                    website: e.target.value,
                  })
                }
                className="w-full bg-transparent py-4 text-sm text-slate-900 outline-none"
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4">
              <Mail className="text-purple-600" size={19} />
              <input
                type="email"
                required
                placeholder="Your work email"
                value={auditForm.email}
                onChange={(e) =>
                  setAuditForm({
                    ...auditForm,
                    email: e.target.value,
                  })
                }
                className="w-full bg-transparent py-4 text-sm text-slate-900 outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-purple-700"
            >
              Audit my website
              <ArrowUpRight size={18} />
            </button>
          </form>

          <Link
            href="/services"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-pink-300"
          >
            Explore our services <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ================= CATEGORY DISCOVERY ================= */}
      
      
<section className="border-b border-slate-100 bg-white px-5 py-12">
  <div className="mx-auto max-w-7xl">

    {/* Category Tabs */}
    <div className="mb-8 flex flex-wrap justify-center gap-3">
      {serviceCategories.map((category, index) => (
        <button
          key={category.name}
          onClick={() => setActiveCategory(index)}
          className={`rounded-full px-6 py-3 text-sm font-bold transition ${
            activeCategory === index
              ? "bg-purple-600 text-white shadow-lg shadow-purple-200"
              : "bg-slate-100 text-slate-600 hover:bg-purple-50 hover:text-purple-700"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>

    {/* Category Items */}
    <div className="flex flex-wrap justify-center gap-3">
      {serviceCategories[activeCategory].items.map((item, index) => {

        // Check item type
        const isString = typeof item === "string";
        const isCountry = !isString && "flag" in item;
        const isIndustry = !isString && "icon" in item;

        // Get item name
        const itemName = isString ? item : item.name;

        // Default icons for normal string categories
        const DefaultIcon =
          activeCategory === 0
            ? categoryIcon[index] || Globe
            : activeCategory === 1
              ? Building2
              : activeCategory === 2
                ? Globe
                : Users;

        // Industry icon
        const IndustryIcon = isIndustry ? item.icon : null;

        return (
          <span
            key={itemName}
            className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50/50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-purple-400 hover:bg-purple-100 hover:text-purple-700"
          >
            {/* Country Flag */}
            {isCountry ? (
              <img
                src={item.flag}
                alt={`${item.name} flag`}
                className="h-4 w-6 rounded-sm object-cover"
              />
            ) : isIndustry && IndustryIcon ? (

              /* Industry Icon */
              <IndustryIcon
                size={16}
                className="shrink-0 text-purple-600"
              />

            ) : (

              /* Default Category Icon */
              <DefaultIcon
                size={16}
                className="shrink-0 text-purple-600"
              />
            )}

            <span>{itemName}</span>
          </span>
        );
      })}
    </div>

  </div>
</section>



      {/* ================= TECHNOLOGY SLIDER ================= */}
      <section className="overflow-hidden border-b border-slate-100 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 lg:flex-row">
          <div className="shrink-0 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-600">
              Powered By
            </p>
            <h3 className="text-xl font-extrabold text-slate-900">
              Technologies
            </h3>
          </div>

          <div className="grid flex-1 grid-cols-3 items-center gap-6 sm:grid-cols-4 lg:grid-cols-6">
            {technologyLogos.map((technology) => (
              <div
                key={technology.name}
                className="flex h-16 items-center justify-center rounded-xl bg-slate-50 p-3 transition hover:bg-purple-50"
                title={technology.name}
              >
                <img
                  src={technology.src}
                  alt={technology.name}
                  loading="lazy"
                  className="max-h-10 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= AI POWERED SEO ================= */}
      <section className="bg-[#faf8ff] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div className="relative rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/60 md:p-9">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white">
                  <WandSparkles size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    AI-Powered SEO Marketing
                  </h3>
                  <p className="text-xs text-slate-500">
                    SEO + AEO + GEO optimization
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-green-50 px-3 py-2 text-xs font-bold text-green-600">
                Smart Growth
              </span>
            </div>

            <div className="py-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-purple-600">
                How customers discover your business
              </p>
              <div className="rounded-2xl bg-purple-50 p-6">
                <p className="text-xl font-bold leading-relaxed text-slate-800 md:text-2xl">
                  "Which is the best{" "}
                  <span className="text-purple-600">service provider</span>{" "}
                  for my business needs?"
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 p-6">
              <div className="mb-5 flex items-center gap-3 text-sm font-bold text-slate-800">
                <MessageCircle className="text-purple-600" />
                AI Search & Discovery
              </div>

              <p className="text-sm leading-7 text-slate-600">
                Help your business become easier to discover through relevant
                search results, AI-generated answers, and conversational search
                experiences with strategic SEO, AEO, and GEO optimization.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-600 text-white">
                  <Building2 />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-900">Your Business</p>
                  <p className="text-xs text-slate-500">
                    Authority · Relevance · AI Visibility
                  </p>
                </div>
                <ArrowUpRight className="text-purple-600" />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Organic Visibility",
                "AI Search Presence",
                "Qualified Traffic",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-bold text-green-700"
                >
                  <CheckCircle2 size={15} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-purple-700">
              <Sparkles size={15} />
              The Future of Search Marketing
            </span>

            <h2 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              How AI-Powered SEO Marketing Can Help Your Business{" "}
              <span className="text-purple-600">Grow</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Search engines and customer discovery are evolving with
              artificial intelligence. Traditional SEO alone is no longer the
              complete picture. Businesses need a comprehensive search
              marketing strategy that combines Search Engine Optimization
              (SEO), Answer Engine Optimization (AEO), and Generative Engine
              Optimization (GEO). We help businesses improve organic search
              rankings, strengthen online authority, and increase visibility
              across traditional search engines and AI-powered discovery
              platforms.
            </p>

            <div className="mt-8 space-y-6">
              {[
                {
                  title: "Search Engine Optimization (SEO)",
                  icon: Search,
                  text: "Improve keyword rankings, website performance, technical SEO, content quality, and organic traffic with data-driven SEO strategies.",
                },
                {
                  title: "Answer Engine Optimization (AEO)",
                  icon: MessageCircle,
                  text: "Optimize website content to answer customer questions and improve your chances of appearing in featured answers and conversational search experiences.",
                },
                {
                  title: "Generative Engine Optimization (GEO)",
                  icon: Globe,
                  text: "Strengthen brand authority, entity signals, digital presence, and relevant content to improve discoverability across generative AI search platforms.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                      <Icon size={23} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-3 font-bold text-purple-700 transition hover:gap-5"
            >
              Explore Our SEO, AEO & GEO Services
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SERVICES TABS ================= */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Services We Use"
            title="Complete Digital Solutions For Modern Businesses"
            description="From SEO and paid marketing to web design and development, we create growth-focused digital experiences that generate leads, sales, and long-term business success."
          />

          <div className="mx-auto mb-10 flex max-w-3xl flex-wrap justify-center gap-3">
            {serviceGroups.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                className={`flex items-center gap-2 rounded-xl px-6 py-4 text-sm font-bold transition ${
                  activeService === service.id
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-200"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-purple-300 hover:text-purple-700"
                }`}
              >
                {service.id === "marketing" ? (
                  <TrendingUp size={18} />
                ) : service.id === "design" ? (
                  <PenTool size={18} />
                ) : (
                  <Code2 size={18} />
                )}
                {service.title}
              </button>
            ))}
          </div>

          {selectedService && (
            <div className="grid items-center gap-12 rounded-3xl bg-[#faf8ff] p-6 md:p-10 lg:grid-cols-2 lg:p-14">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-purple-600">
                  {selectedService.subtitle}
                </span>

                <h3 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
                  {selectedService.heading}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {selectedService.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {selectedService.links.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-purple-500 hover:bg-purple-600 hover:text-white"
                      >
                        <Icon size={16} />
                        {item.title}
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href="/seo-services"
                  className="mt-9 inline-flex items-center gap-3 rounded-xl bg-purple-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-purple-700"
                >
                  Explore Services
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-purple-200 to-pink-100 blur-2xl opacity-60" />
                <img
                  src={selectedService.image}
                  alt={selectedService.heading}
                  loading="lazy"
                  className="relative h-full min-h-[280px] w-full rounded-2xl object-cover shadow-xl"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================= TECHNOLOGIES GRID ================= */}
      <section className="bg-[#faf8ff] px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Technologies We Use"
            title="Modern Technologies & Platforms"
            highlight="Powering Digital Business Growth"
            description="We use modern technologies, development frameworks, ecommerce platforms, and digital marketing tools to create high-performing websites, scalable applications, and result-driven marketing campaigns."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((technology) => (
              <div
                key={technology.name}
                className="group rounded-2xl border border-purple-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-100"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 text-2xl font-black text-white shadow-lg">
                  {technology.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {technology.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {technology.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WORK PROCESS ================= */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="⚙ Our Work Process"
            title="Strategic Process Designed For Long-Term Business Growth"
            description="We follow a structured, data-driven workflow that helps businesses improve visibility, generate leads, increase conversions, and scale consistently."
          />

          <div className="space-y-8">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:shadow-xl lg:grid-cols-[100px_1fr_300px]"
                >
                  <div className="flex items-center justify-center bg-purple-50 p-6 text-3xl font-black text-purple-600">
                    {step.number}
                  </div>

                  <div className="p-7 md:p-10">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                      <Icon size={26} />
                    </div>

                    <span className="text-xs font-bold uppercase tracking-widest text-purple-600">
                      {step.subtitle}
                    </span>

                    <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-4 leading-8 text-slate-600">
                      {step.description}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {step.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-2 text-sm font-medium text-slate-700"
                        >
                          <Check size={17} className="text-green-500" />
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hidden bg-purple-50 p-6 lg:flex lg:items-center">
                    <img
                      src={step.image}
                      alt={step.title}
                      loading="lazy"
                      className="w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="bg-[#faf8ff] px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Partner With Us"
            title="SEO Built Around Your Business, Not a Template"
            description="Choose a team that brings thoughtful strategy, clear communication, and steady optimization to the work of growing your search presence."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {partnerBenefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-purple-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                    <Icon size={26} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#241044] to-purple-700 p-8 text-white md:flex-row md:p-10">
            <div>
              <span className="text-sm font-semibold text-purple-200">
                Clear priorities. Consistent progress.
              </span>
              <h3 className="mt-2 text-2xl font-extrabold">
                Let's grow your business together.
              </h3>
              <p className="mt-3 text-sm text-purple-100">
                Start with a conversation about your goals, your market, and
                the search opportunities ahead.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-purple-700 transition hover:bg-purple-100"
            >
              Talk with our team
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= PACKAGES ================= */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Digital Marketing Packages"
            title="Packages Built for Revenue Growth"
            description="Digital marketing packages for scalable business growth. Our services combine strategic SEO, paid media, social growth, and conversion optimization to support measurable business performance."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-purple-600">
                    Explore Package
                    <ArrowRight size={17} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-xl bg-purple-600 px-8 py-4 font-bold text-white transition hover:bg-purple-700"
            >
              Get Free Audit Report
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="bg-[#faf8ff] px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Results-Driven Digital Growth"
            title="What Benefits Do You Get?"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {growthBenefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl bg-white p-7 shadow-sm transition hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Digital Marketing Solutions"
            title="Digital Marketing Services Solutions For Businesses Across Every Industry"
            description="We provide digital marketing solutions tailored for businesses across multiple industries, helping brands increase visibility, generate qualified leads, improve search rankings, and drive long-term business growth."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <div
                  key={industry.title}
                  className="rounded-2xl border border-purple-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 text-white">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {industry.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {industry.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= AWARDS ================= */}
      <section className="bg-[#faf8ff] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-purple-700">
              <Award size={16} />
              Featured & Recognized
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Work with a Trusted Award-Winning Digital Marketing Agency
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Proudly featured among top digital marketing and SEO agencies
              for delivering consistent growth, measurable performance, and
              client-first strategies.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-purple-600 px-7 py-4 font-bold text-white transition hover:bg-purple-700"
            >
              Get Free Analysis
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {awards.map((award, index) => (
              <div
                key={award}
                className="flex min-h-36 items-center justify-center rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={award}
                  alt={`Agency recognition ${index + 1}`}
                  loading="lazy"
                  className="max-h-28 w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONVERSION STATS ================= */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                  <Icon size={27} />
                </div>

                <p className="text-xs font-extrabold tracking-widest text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-4 text-3xl font-black text-purple-700">
                  {stat.value}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#160d31] via-[#35105f] to-purple-700 px-5 py-20 text-white md:py-28">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-pink-500/20 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-300/20 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-purple-100">
            <Rocket size={17} />
            Let's Build Your Growth Strategy
          </span>

          <h2 className="mt-7 text-3xl font-black leading-tight md:text-5xl lg:text-6xl">
            Ready to turn search attention into{" "}
            <span className="text-pink-300">Sustainable Growth?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-purple-100/80">
            Pair SEO, paid media and better web experiences to attract
            qualified prospects and build demand you can measure.
          </p>

          <form
            onSubmit={handleContactSubmit}
            className="mx-auto mt-10 grid max-w-4xl gap-4 rounded-2xl bg-white p-5 text-left shadow-2xl sm:grid-cols-2"
          >
            <input
              type="text"
              required
              placeholder="Your Name"
              value={contactForm.name}
              onChange={(e) =>
                setContactForm({ ...contactForm, name: e.target.value })
              }
              className="rounded-xl border border-slate-200 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-purple-500"
            />

            <input
              type="email"
              required
              placeholder="Business Email"
              value={contactForm.email}
              onChange={(e) =>
                setContactForm({ ...contactForm, email: e.target.value })
              }
              className="rounded-xl border border-slate-200 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-purple-500"
            />

            <input
              type="tel"
              required
              placeholder="Phone Number"
              value={contactForm.phone}
              onChange={(e) =>
                setContactForm({ ...contactForm, phone: e.target.value })
              }
              className="rounded-xl border border-slate-200 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-purple-500"
            />

            <input
              type="text"
              placeholder="Website (Optional)"
              value={contactForm.website}
              onChange={(e) =>
                setContactForm({ ...contactForm, website: e.target.value })
              }
              className="rounded-xl border border-slate-200 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-purple-500"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-3 rounded-xl bg-purple-600 px-6 py-4 font-bold text-white transition hover:bg-purple-700 sm:col-span-2"
            >
              Plan My Growth Strategy
              <ArrowRight size={19} />
            </button>

            {formMessage && (
              <p className="text-center text-sm text-green-600 sm:col-span-2">
                {formMessage}
              </p>
            )}
          </form>

          <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-4 text-xs font-semibold text-purple-100">
            {[
              "Award-Winning Agency",
              "Performance-Driven Experts",
              "ROI-Focused Growth Strategies",
              "15+ Years Experience",
              "1600+ Happy Clients",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pink-300" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};

export default HomeDirect;
