
import {
  Search,
  Facebook,
  PenTool,
  Link,
  Star,
  ChartLine,
  FileSignature,
  MousePointer,
  Dices,
  Coins,
  Laptop,
  PanelsTopLeft,
  PencilRuler,
  Globe,
  Smartphone,
  ShoppingCart,
  Layers,
  Store,
  Code,
  Monitor,
} from "lucide-react";

export const services = [
  {
    id: 1,
    title: "SEO",
    slug: "seo-services",
    description:
      "Enhance your online visibility and drive organic traffic with advanced on-page, technical, and off-page SEO built to rank higher and stay there.",
    icon: Search,
    imageUrl: "assets/img/icons/service-icon1.svg",
    category: "Digital Marketing",
    subtitle: "Grow Your Visibility and Organic Search Traffic",
    overview:
      "Our SEO services help businesses improve their visibility in search engines, attract relevant visitors, and generate consistent organic leads. We combine technical SEO, keyword research, content optimization, and link-building strategies to build long-term search performance.",
    benefits: [
      "Improve search engine rankings for relevant keywords.",
      "Increase qualified organic website traffic.",
      "Improve website structure and technical performance.",
      "Build brand visibility and online credibility.",
      "Generate long-term leads without depending entirely on paid advertising.",
    ],
    features: [
      "Technical SEO audit and implementation",
      "Keyword research and competitor analysis",
      "On-page SEO and content optimization",
      "Internal linking and website structure optimization",
      "Off-page SEO and link-building strategies",
      "SEO performance tracking and reporting",
    ],
    process: [
      {
        title: "Website Audit",
        description:
          "We analyze your website's technical health, existing rankings, content, and SEO opportunities.",
      },
      {
        title: "Keyword Strategy",
        description:
          "We identify relevant search terms based on your audience, services, and business objectives.",
      },
      {
        title: "SEO Implementation",
        description:
          "We optimize website pages, technical elements, content, and internal linking.",
      },
      {
        title: "Monitoring and Growth",
        description:
          "We monitor rankings, organic traffic, and performance to continuously improve results.",
      },
    ],
    whyChooseUs:
      "We focus on sustainable SEO strategies, transparent reporting, and improvements aligned with your business goals rather than short-term ranking tricks.",
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "SEO timelines depend on competition, website condition, and industry. Meaningful improvements often take several months of consistent work.",
      },
      {
        question: "Do you provide keyword research?",
        answer:
          "Yes. Keyword research and search-intent analysis are part of our SEO planning process.",
      },
      {
        question: "Can SEO help generate business leads?",
        answer:
          "Yes. SEO can attract users actively searching for your products or services and help convert relevant traffic into enquiries.",
      },
    ],
  },
  {
    id: 2,
    title: "Social Media",
    slug: "social-media-marketing-services",
    description:
      "Build a strong brand presence and engage your audience with strategic social media campaigns across the platforms that matter most to you.",
    icon: Facebook,
    imageUrl: "assets/img/icons/service-icon2.svg",
    category: "Digital Marketing",
    subtitle: "Build Your Brand and Connect With Your Audience",
    overview:
      "Our social media marketing services help businesses create a consistent online presence, connect with potential customers, and grow their communities. We plan content, manage campaigns, and track engagement across relevant social platforms.",
    benefits: [
      "Increase brand awareness and recognition.",
      "Build an engaged online community.",
      "Drive relevant traffic to your website.",
      "Maintain consistent communication with customers.",
      "Generate enquiries through social media campaigns.",
    ],
    features: [
      "Social media strategy and planning",
      "Content calendar creation",
      "Post and creative planning",
      "Social media account management",
      "Audience engagement and community management",
      "Campaign performance reporting",
    ],
    process: [
      {
        title: "Brand Analysis",
        description:
          "We understand your business, audience, competitors, and existing social media presence.",
      },
      {
        title: "Content Planning",
        description:
          "We prepare a content calendar with suitable topics, formats, and publishing schedules.",
      },
      {
        title: "Content Publishing",
        description:
          "We coordinate social media posts and campaigns across your selected platforms.",
      },
      {
        title: "Performance Review",
        description:
          "We review engagement, reach, audience growth, and campaign performance.",
      },
    ],
    whyChooseUs:
      "We combine creative content planning with performance-focused social media management to help your brand build meaningful relationships with customers.",
    faqs: [
      {
        question: "Which social media platforms do you manage?",
        answer:
          "Platform selection depends on your audience and business goals. Options can include Facebook, Instagram, LinkedIn, and other relevant platforms.",
      },
      {
        question: "Do you create social media content?",
        answer:
          "Yes. Content planning and creative coordination can be included in your social media marketing plan.",
      },
      {
        question: "How often should a business post?",
        answer:
          "Posting frequency depends on your audience, platform, and available content. We recommend a consistent and sustainable schedule.",
      },
    ],
  },
  {
    id: 3,
    title: "Content",
    slug: "content-marketing-strategy-services",
    description:
      "We craft compelling content that educates, entertains, and inspires your audience — driving engagement, trust, and long-term brand loyalty.",
    icon: PenTool,
    imageUrl: "assets/img/icons/service-icon3.svg",
    category: "Digital Marketing",
    subtitle: "Create Valuable Content That Builds Trust",
    overview:
      "Content marketing helps businesses communicate their expertise, answer customer questions, and build lasting relationships. We develop content strategies that align with your audience's needs and your business objectives.",
    benefits: [
      "Establish authority in your industry.",
      "Educate potential customers about your services.",
      "Support organic search visibility.",
      "Build audience trust and engagement.",
      "Support lead generation throughout the customer journey.",
    ],
    features: [
      "Content strategy development",
      "Blog and article writing",
      "Website page content",
      "SEO content optimization",
      "Content calendar planning",
      "Content performance analysis",
    ],
    process: [
      {
        title: "Audience Research",
        description:
          "We identify your target audience, common questions, and content requirements.",
      },
      {
        title: "Content Strategy",
        description:
          "We plan topics, formats, keywords, and publishing priorities.",
      },
      {
        title: "Content Creation",
        description:
          "We develop useful and relevant content aligned with your brand voice.",
      },
      {
        title: "Optimization",
        description:
          "We review content performance and identify opportunities for improvement.",
      },
    ],
    whyChooseUs:
      "Our content approach prioritizes useful information, clear communication, search relevance, and consistency with your brand.",
    faqs: [
      {
        question: "What types of content do you create?",
        answer:
          "Depending on your requirements, we can create blog articles, website content, service pages, and other marketing materials.",
      },
      {
        question: "Is content marketing useful for SEO?",
        answer:
          "Yes. Helpful, relevant, and well-structured content can support search visibility and answer user search intent.",
      },
      {
        question: "Can you follow our existing brand voice?",
        answer:
          "Yes. We can align content with your brand guidelines, preferred tone, and target audience.",
      },
    ],
  },
  {
    id: 4,
    title: "Link Building",
    slug: "link-building-service",
    description:
      "Earn high-authority backlinks from relevant, trusted sources to strengthen your domain authority and improve rankings in competitive niches.",
    icon: Link,
    imageUrl: "assets/img/icons/service-icon4.svg",
    category: "Digital Marketing",
    subtitle: "Strengthen Your Website Authority With Quality Links",
    overview:
      "Our link-building services focus on earning relevant backlinks that support your website's authority and organic search performance. We prioritize relevance, quality, and natural link acquisition.",
    benefits: [
      "Build a stronger backlink profile.",
      "Improve website authority signals.",
      "Increase referral traffic opportunities.",
      "Develop industry relationships.",
      "Support long-term SEO performance.",
    ],
    features: [
      "Backlink profile analysis",
      "Competitor backlink research",
      "Link opportunity identification",
      "Relevant website outreach",
      "Content-led link acquisition",
      "Backlink monitoring and reporting",
    ],
    process: [
      {
        title: "Backlink Audit",
        description:
          "We review your current backlinks and identify potential opportunities and risks.",
      },
      {
        title: "Opportunity Research",
        description:
          "We find relevant websites and publishers within your industry.",
      },
      {
        title: "Outreach",
        description:
          "We coordinate outreach and relevant content opportunities.",
      },
      {
        title: "Reporting",
        description:
          "We track acquired links and review the quality and relevance of the backlink profile.",
      },
    ],
    whyChooseUs:
      "We emphasize relevant, quality-focused link acquisition instead of relying on bulk links or unrelated placements.",
    faqs: [
      {
        question: "What is link building?",
        answer:
          "Link building is the process of earning links from other websites that point to your website.",
      },
      {
        question: "Are all backlinks equally valuable?",
        answer:
          "No. Relevance, editorial quality, website credibility, and context all influence backlink value.",
      },
      {
        question: "Can link building improve SEO?",
        answer:
          "Quality backlinks can support SEO by helping search engines discover content and understand website authority.",
      },
    ],
  },
  {
    id: 5,
    title: "Reputation",
    slug: "online-reputation-management-services",
    description:
      "Monitor, manage, and improve how your brand appears across search results and review platforms so customers trust what they find.",
    icon: Star,
    imageUrl: "assets/img/icons/service-icon15.svg",
    category: "Digital Marketing",
    subtitle: "Build a Positive and Trusted Online Brand Image",
    overview:
      "Online reputation management helps businesses understand and improve how customers perceive their brand online. We support review monitoring, reputation analysis, and consistent brand communication.",
    benefits: [
      "Improve customer confidence.",
      "Monitor brand mentions and reviews.",
      "Identify reputation issues early.",
      "Strengthen brand credibility.",
      "Improve customer feedback management.",
    ],
    features: [
      "Online reputation audit",
      "Review monitoring",
      "Brand mention tracking",
      "Customer feedback strategy",
      "Review response guidance",
      "Reputation performance reporting",
    ],
    process: [
      {
        title: "Reputation Audit",
        description:
          "We review your online presence, customer reviews, and brand mentions.",
      },
      {
        title: "Strategy Development",
        description:
          "We create a plan to address reputation gaps and improve customer communication.",
      },
      {
        title: "Monitoring",
        description:
          "We monitor relevant review platforms and brand mentions.",
      },
      {
        title: "Improvement",
        description:
          "We review feedback trends and refine your reputation management approach.",
      },
    ],
    whyChooseUs:
      "We focus on transparent reputation management and genuine customer feedback rather than misleading reviews or artificial ratings.",
    faqs: [
      {
        question: "What is online reputation management?",
        answer:
          "It is the process of monitoring and improving how a business is perceived across online platforms.",
      },
      {
        question: "Can you help manage customer reviews?",
        answer:
          "Yes. We can help monitor reviews and develop appropriate customer response strategies.",
      },
      {
        question: "Can negative reviews be removed?",
        answer:
          "Reviews can only be removed by a platform when they violate its policies. We focus on legitimate reporting and professional responses.",
      },
    ],
  },
  {
    id: 6,
    title: "Conversion",
    slug: "conversion-rate-optimization",
    description:
      "Turn more of your existing traffic into leads and customers through data-driven landing page, funnel, and UX improvements.",
    icon: ChartLine,
    imageUrl: "assets/img/icons/service-icon16.svg",
    category: "Digital Marketing",
    subtitle: "Convert More Visitors Into Valuable Customers",
    overview:
      "Conversion rate optimization focuses on improving the percentage of website visitors who complete valuable actions. We analyze user journeys, landing pages, forms, and calls to action to identify conversion barriers.",
    benefits: [
      "Improve lead and enquiry generation.",
      "Make better use of existing website traffic.",
      "Reduce friction in user journeys.",
      "Improve landing page performance.",
      "Support better marketing campaign returns.",
    ],
    features: [
      "Conversion funnel analysis",
      "Landing page audit",
      "Call-to-action optimization",
      "Form usability improvements",
      "User journey analysis",
      "A/B testing recommendations",
    ],
    process: [
      {
        title: "Performance Analysis",
        description:
          "We review website analytics and identify pages with conversion opportunities.",
      },
      {
        title: "User Journey Review",
        description:
          "We evaluate navigation, forms, page content, and calls to action.",
      },
      {
        title: "Optimization",
        description:
          "We recommend and implement improvements to important conversion elements.",
      },
      {
        title: "Testing",
        description:
          "We monitor results and refine the experience based on performance data.",
      },
    ],
    whyChooseUs:
      "We use user behavior, analytics, and practical design improvements to make your website more effective at generating enquiries and sales.",
    faqs: [
      {
        question: "What is conversion rate optimization?",
        answer:
          "CRO is the process of improving a website so a higher percentage of visitors complete a desired action.",
      },
      {
        question: "What can be optimized?",
        answer:
          "Landing pages, forms, navigation, calls to action, checkout flows, and other important user journeys can be optimized.",
      },
      {
        question: "Do I need high traffic for CRO?",
        answer:
          "More traffic can provide more data, but usability improvements can still be valuable for websites with smaller audiences.",
      },
    ],
  },
  {
    id: 7,
    title: "Guest Posting",
    slug: "guest-posting-services",
    description:
      "Get published on relevant, high-authority sites to build backlinks, referral traffic, and brand credibility in your industry.",
    icon: FileSignature,
    imageUrl: "assets/img/icons/service-icon17.svg",
    category: "Digital Marketing",
    subtitle: "Expand Your Reach Through Relevant Publications",
    overview:
      "Guest posting helps brands reach new audiences by publishing useful content on relevant third-party websites. It can support brand awareness, referral traffic, and a natural backlink strategy.",
    benefits: [
      "Reach relevant industry audiences.",
      "Build brand awareness and credibility.",
      "Generate referral traffic.",
      "Create industry publishing relationships.",
      "Support content-led link acquisition.",
    ],
    features: [
      "Publisher research",
      "Guest post topic planning",
      "Content development",
      "Editorial outreach",
      "Publication coordination",
      "Placement reporting",
    ],
    process: [
      {
        title: "Niche Research",
        description:
          "We identify websites and publications relevant to your industry.",
      },
      {
        title: "Topic Selection",
        description:
          "We develop useful topics that match publisher requirements and audience interests.",
      },
      {
        title: "Content and Outreach",
        description:
          "We prepare content and coordinate editorial outreach.",
      },
      {
        title: "Publication Tracking",
        description:
          "We track confirmed placements and review their relevance.",
      },
    ],
    whyChooseUs:
      "We prioritize relevant publishers and useful editorial content to help your brand reach the right audience.",
    faqs: [
      {
        question: "What is guest posting?",
        answer:
          "Guest posting means publishing an article on another website, usually to reach its audience and build brand visibility.",
      },
      {
        question: "Do you write the guest articles?",
        answer:
          "Content creation can be included depending on the selected service scope.",
      },
      {
        question: "How do you select websites?",
        answer:
          "We consider industry relevance, audience fit, editorial standards, and website quality.",
      },
    ],
  },
  {
    id: 8,
    title: "Pay Per Click",
    slug: "ppc-services",
    description:
      "Reach your audience instantly and drive qualified leads with targeted PPC campaigns, compelling ad copy, and continuous bid optimization.",
    icon: MousePointer,
    imageUrl: "assets/img/icons/service-icon18.svg",
    category: "Digital Marketing",
    subtitle: "Reach Your Customers With Targeted Paid Campaigns",
    overview:
      "Our PPC services help businesses reach potential customers through paid advertising campaigns. We plan targeting, ad creatives, landing pages, and campaign optimization around your marketing objectives.",
    benefits: [
      "Reach relevant audiences quickly.",
      "Generate targeted website traffic.",
      "Control advertising budgets.",
      "Measure campaign performance.",
      "Support lead generation and sales.",
    ],
    features: [
      "PPC strategy and account planning",
      "Keyword and audience research",
      "Ad copy development",
      "Campaign setup and management",
      "Conversion tracking",
      "Budget and bid optimization",
    ],
    process: [
      {
        title: "Campaign Planning",
        description:
          "We understand your business goals, audience, budget, and target locations.",
      },
      {
        title: "Campaign Setup",
        description:
          "We prepare campaign structures, targeting, ad groups, and tracking.",
      },
      {
        title: "Launch and Optimization",
        description:
          "We monitor advertising performance and improve targeting and bidding.",
      },
      {
        title: "Reporting",
        description:
          "We report on clicks, conversions, cost, and campaign performance.",
      },
    ],
    whyChooseUs:
      "We focus on measurable advertising activity, relevant targeting, and ongoing campaign improvements.",
    faqs: [
      {
        question: "What does PPC mean?",
        answer:
          "Pay-per-click is an advertising model where advertisers pay when users click their ads.",
      },
      {
        question: "Which platforms can be used for PPC?",
        answer:
          "Depending on your audience, campaigns may use Google Ads, Microsoft Advertising, and other relevant paid advertising platforms.",
      },
      {
        question: "Is the advertising budget included?",
        answer:
          "Advertising spend is generally separate from campaign management fees and should be agreed upon before launch.",
      },
    ],
  },
  {
    id: 9,
    title: "Gambling SEO",
    slug: "gambling-seo-services",
    description:
      "Specialized SEO for sportsbooks, betting platforms, and iGaming brands built to compete in one of the most contested search verticals.",
    icon: Dices,
    imageUrl: "assets/img/icons/service-icon1.svg",
    category: "Digital Marketing",
    subtitle: "Search Optimization for the Gambling Industry",
    overview:
      "Our gambling SEO service focuses on organic search strategy for eligible gambling and betting businesses. We consider competitive search terms, technical requirements, content quality, and applicable advertising and regulatory restrictions.",
    benefits: [
      "Improve visibility for relevant search terms.",
      "Strengthen website technical health.",
      "Develop industry-focused content.",
      "Improve website structure and navigation.",
      "Build a measurable organic search strategy.",
    ],
    features: [
      "Industry-specific keyword research",
      "Technical SEO analysis",
      "Landing page optimization",
      "Content strategy",
      "Competitor analysis",
      "Organic performance reporting",
    ],
    process: [
      {
        title: "Industry Assessment",
        description:
          "We review your website, target markets, competition, and applicable restrictions.",
      },
      {
        title: "Search Strategy",
        description:
          "We identify relevant search opportunities and prioritize suitable keywords.",
      },
      {
        title: "Optimization",
        description:
          "We improve technical SEO, page structure, and content quality.",
      },
      {
        title: "Monitoring",
        description:
          "We track organic visibility and refine the strategy based on results.",
      },
    ],
    whyChooseUs:
      "We combine technical SEO and content planning while recognizing that gambling-related businesses may face additional market and regulatory restrictions.",
    faqs: [
      {
        question: "What is gambling SEO?",
        answer:
          "Gambling SEO is search engine optimization tailored to eligible betting and gambling-related websites.",
      },
      {
        question: "Do you provide international SEO?",
        answer:
          "International targeting can be planned where the business is legally permitted to operate and promote its services.",
      },
      {
        question: "Does gambling SEO require special consideration?",
        answer:
          "Yes. Market-specific laws, licensing requirements, platform policies, and advertising restrictions must be considered.",
      },
    ],
  },
  {
    id: 10,
    title: "Casino SEO",
    slug: "casino-seo-services",
    description:
      "Rank and grow your online casino platform with SEO strategies built around player search intent, compliance, and long-term authority.",
    icon: Coins,
    imageUrl: "assets/img/icons/service-icon2.svg",
    category: "Digital Marketing",
    subtitle: "Build Organic Search Visibility for Casino Websites",
    overview:
      "Casino SEO focuses on improving the technical quality, content structure, and search visibility of eligible online casino websites. Strategies must account for competition, licensing, and market-specific regulations.",
    benefits: [
      "Improve organic search visibility.",
      "Build clear website information architecture.",
      "Optimize relevant content and landing pages.",
      "Identify technical SEO issues.",
      "Track organic search performance.",
    ],
    features: [
      "Casino keyword research",
      "Technical SEO audits",
      "Content and landing page optimization",
      "Competitor research",
      "Website structure improvements",
      "SEO performance reporting",
    ],
    process: [
      {
        title: "Website Review",
        description:
          "We assess technical health, website structure, existing content, and target markets.",
      },
      {
        title: "Keyword Planning",
        description:
          "We identify relevant search terms and content opportunities.",
      },
      {
        title: "SEO Improvements",
        description:
          "We implement suitable technical, content, and on-page improvements.",
      },
      {
        title: "Performance Tracking",
        description:
          "We monitor organic search performance and identify further opportunities.",
      },
    ],
    whyChooseUs:
      "We take a structured approach to competitive casino SEO, with attention to technical quality, content usefulness, and relevant compliance requirements.",
    faqs: [
      {
        question: "What is casino SEO?",
        answer:
          "Casino SEO is the process of improving organic search visibility for eligible casino-related websites.",
      },
      {
        question: "Can casino SEO target different countries?",
        answer:
          "Country-specific SEO can be planned where the business is legally authorized to operate and market its services.",
      },
      {
        question: "What are the main parts of casino SEO?",
        answer:
          "Common areas include technical SEO, keyword research, content optimization, website structure, and performance monitoring.",
      },
    ],
  },
  {
    id: 11,
    title: "Website Design",
    slug: "website-design-packages",
    description:
      "Custom, mobile-responsive websites built to reflect your brand and convert visitors — from starter sites to fully custom builds.",
    icon: Laptop,
    imageUrl: "assets/img/icons/service-icon3.svg",
    category: "Web Design & Development",
    subtitle: "Professional Websites Designed Around Your Business",
    overview:
      "We design professional websites that communicate your brand, present your services, and create a smooth experience for visitors. Each website is planned around your business goals, content, and target audience.",
    benefits: [
      "Create a professional online presence.",
      "Build trust with potential customers.",
      "Provide a consistent experience across devices.",
      "Present products and services clearly.",
      "Support enquiries, bookings, and sales.",
    ],
    features: [
      "Custom website layouts",
      "Responsive page design",
      "Homepage and inner-page design",
      "Contact forms and enquiry sections",
      "Basic on-page SEO structure",
      "Website speed and usability considerations",
    ],
    process: [
      {
        title: "Requirement Discussion",
        description:
          "We understand your business, website goals, audience, and required pages.",
      },
      {
        title: "Design Planning",
        description:
          "We plan the website structure, content sections, and visual direction.",
      },
      {
        title: "Development",
        description:
          "We build the website and integrate the agreed functionality.",
      },
      {
        title: "Testing and Launch",
        description:
          "We test responsiveness, links, forms, and important website functions before launch.",
      },
    ],
    whyChooseUs:
      "We combine practical design, clear navigation, responsive layouts, and business-focused functionality to create websites that are useful and easy to manage.",
    faqs: [
      {
        question: "How long does website development take?",
        answer:
          "The timeline depends on the number of pages, design complexity, functionality, and availability of content.",
      },
      {
        question: "Will my website work on mobile devices?",
        answer:
          "Yes. Responsive design is considered so the website can adapt to mobile, tablet, and desktop screens.",
      },
      {
        question: "Can I update my website later?",
        answer:
          "Yes. The available editing options depend on the technology and content management system selected for your website.",
      },
    ],
  },
  {
    id: 12,
    title: "Landing Pages",
    slug: "landing-pages-design",
    description:
      "High-converting, campaign-ready landing pages designed around a single clear goal — signups, sales, or leads.",
    icon: PanelsTopLeft,
    imageUrl: "assets/img/icons/service-icon4.svg",
    category: "Web Design & Development",
    subtitle: "Landing Pages Built to Turn Visitors Into Leads",
    overview:
      "We create focused landing pages for advertising campaigns, product launches, lead generation, and promotions. Each page is structured around a clear message and a specific visitor action.",
    benefits: [
      "Create focused campaign experiences.",
      "Improve clarity of marketing messages.",
      "Encourage enquiries and signups.",
      "Reduce unnecessary navigation distractions.",
      "Support campaign performance tracking.",
    ],
    features: [
      "Conversion-focused page structure",
      "Custom hero and CTA sections",
      "Lead capture forms",
      "Mobile-responsive layouts",
      "Trust and testimonial sections",
      "Analytics and tracking integration",
    ],
    process: [
      {
        title: "Campaign Understanding",
        description:
          "We understand the offer, audience, traffic source, and intended conversion.",
      },
      {
        title: "Page Structure",
        description:
          "We organize the headline, benefits, supporting content, and calls to action.",
      },
      {
        title: "Design and Build",
        description:
          "We create and develop the landing page for desktop and mobile visitors.",
      },
      {
        title: "Review",
        description:
          "We test the page, forms, and key user interactions before launch.",
      },
    ],
    whyChooseUs:
      "We build campaign-specific pages with clear messaging, responsive layouts, and user-friendly conversion paths.",
    faqs: [
      {
        question: "What is a landing page?",
        answer:
          "A landing page is a focused web page designed for a particular campaign or visitor action.",
      },
      {
        question: "Can you create landing pages for ads?",
        answer:
          "Yes. Landing pages can be designed for campaigns from platforms such as Google Ads and social media.",
      },
      {
        question: "Can the landing page collect leads?",
        answer:
          "Yes. Lead forms and enquiry integrations can be included according to your requirements.",
      },
    ],
  },
  {
    id: 13,
    title: "UI/UX Design",
    slug: "ui-ux-design-services-company",
    description:
      "User research, wireframes, and polished interfaces that make your product intuitive, engaging, and easy to use.",
    icon: PencilRuler,
    imageUrl: "assets/img/icons/service-icon15.svg",
    category: "Web Design & Development",
    subtitle: "Design Digital Experiences People Enjoy Using",
    overview:
      "Our UI/UX design service focuses on creating intuitive digital experiences. We plan user journeys, page structures, wireframes, and visual interfaces that make websites and applications easier to understand and use.",
    benefits: [
      "Improve usability and navigation.",
      "Create consistent interface designs.",
      "Make important actions easier to find.",
      "Improve the overall user experience.",
      "Create a clear design foundation for development.",
    ],
    features: [
      "User flow planning",
      "Wireframe development",
      "Website and application UI design",
      "Responsive interface layouts",
      "Design system and component planning",
      "Prototype preparation",
    ],
    process: [
      {
        title: "Discovery",
        description:
          "We understand your users, business goals, product requirements, and design challenges.",
      },
      {
        title: "Wireframing",
        description:
          "We prepare page structures and user flows before detailed visual design.",
      },
      {
        title: "Visual Design",
        description:
          "We develop the interface with consistent typography, spacing, colors, and components.",
      },
      {
        title: "Design Handoff",
        description:
          "We organize design assets and specifications for the development team.",
      },
    ],
    whyChooseUs:
      "We focus on usability, consistency, and practical interfaces that support both user needs and business objectives.",
    faqs: [
      {
        question: "What is the difference between UI and UX?",
        answer:
          "UX focuses on the overall user experience and usability, while UI focuses on the visual and interactive interface.",
      },
      {
        question: "Do you provide wireframes?",
        answer:
          "Yes. Wireframes can be prepared to establish page structure and user flows before visual design.",
      },
      {
        question: "Can you design mobile interfaces?",
        answer:
          "Yes. We can plan responsive website interfaces and mobile application screens.",
      },
    ],
  },
  {
    id: 14,
    title: "WordPress",
    slug: "wordpress-website-design-development",
    description:
      "Custom WordPress websites that are fast, secure, and easy for your team to update without touching code.",
    icon: Globe,
    imageUrl: "assets/img/icons/service-icon16.svg",
    category: "Web Design & Development",
    subtitle: "Flexible and Easy-to-Manage WordPress Websites",
    overview:
      "We design and develop WordPress websites for businesses that need a flexible platform for managing pages, publishing content, and presenting their services online.",
    benefits: [
      "Manage website content through an admin dashboard.",
      "Publish blogs and updates easily.",
      "Use flexible themes and plugins.",
      "Support SEO-friendly website structures.",
      "Extend functionality as business needs grow.",
    ],
    features: [
      "Custom WordPress website design",
      "Theme customization",
      "Plugin configuration",
      "Page and blog setup",
      "Contact form integration",
      "Responsive design and basic SEO setup",
    ],
    process: [
      {
        title: "Requirements",
        description:
          "We identify required pages, content, features, and administrative needs.",
      },
      {
        title: "WordPress Setup",
        description:
          "We configure WordPress, the theme, and required plugins.",
      },
      {
        title: "Design and Development",
        description:
          "We customize the website and create the required pages and functionality.",
      },
      {
        title: "Launch and Handover",
        description:
          "We test the website and provide guidance for managing its content.",
      },
    ],
    whyChooseUs:
      "We create WordPress websites with practical administration, clean layouts, and functionality that can grow with your business.",
    faqs: [
      {
        question: "Can I update my WordPress website myself?",
        answer:
          "Yes. WordPress provides an administration dashboard for managing pages, posts, images, and supported content.",
      },
      {
        question: "Can you customize an existing WordPress theme?",
        answer:
          "Yes. Existing themes can be customized according to your design and functionality requirements.",
      },
      {
        question: "Can you build a WordPress business website?",
        answer:
          "Yes. We can create business websites with service pages, enquiry forms, blogs, and other required sections.",
      },
    ],
  },
  {
    id: 15,
    title: "Responsive Design",
    slug: "responsive-web-design-services",
    description:
      "Websites that look and perform flawlessly across every device — mobile, tablet, and desktop alike.",
    icon: Smartphone,
    imageUrl: "assets/img/icons/service-icon17.svg",
    category: "Web Design & Development",
    subtitle: "One Website That Adapts to Every Screen",
    overview:
      "Responsive web design ensures that website content and layouts adapt to different screen sizes. We create flexible interfaces that provide a consistent experience across smartphones, tablets, laptops, and desktops.",
    benefits: [
      "Improve mobile usability.",
      "Maintain consistent branding across devices.",
      "Make navigation easier on smaller screens.",
      "Support mobile-first search experiences.",
      "Reduce the need for separate desktop and mobile websites.",
    ],
    features: [
      "Mobile-first layout planning",
      "Flexible grid systems",
      "Responsive navigation",
      "Optimized images and media",
      "Touch-friendly interface elements",
      "Cross-device testing",
    ],
    process: [
      {
        title: "Device Review",
        description:
          "We review the website's existing layout and identify screen-size issues.",
      },
      {
        title: "Responsive Planning",
        description:
          "We define suitable breakpoints, layout changes, and navigation behavior.",
      },
      {
        title: "Implementation",
        description:
          "We adapt page sections, typography, images, and components for different screens.",
      },
      {
        title: "Testing",
        description:
          "We check important pages and interactions across supported device sizes.",
      },
    ],
    whyChooseUs:
      "We focus on practical responsive layouts that preserve content clarity, accessibility, and usability on different devices.",
    faqs: [
      {
        question: "What is responsive web design?",
        answer:
          "Responsive web design allows a website layout to adapt to different screen sizes and devices.",
      },
      {
        question: "Will responsive design work on mobile phones?",
        answer:
          "Yes. Mobile screens are an important part of responsive design planning and testing.",
      },
      {
        question: "Can you make my existing website responsive?",
        answer:
          "Yes. We can review an existing website and update its layouts and components to improve responsiveness.",
      },
    ],
  },
  {
    id: 16,
    title: "Ecommerce",
    slug: "ecommerce-website-design-development",
    description:
      "Full-featured online stores with secure payments, product management, and a seamless checkout experience.",
    icon: ShoppingCart,
    imageUrl: "assets/img/icons/service-icon18.svg",
    category: "Web Design & Development",
    subtitle: "Build an Online Store That Supports Your Business",
    overview:
      "We develop ecommerce websites that help businesses showcase products, manage orders, and sell online. The store structure and features are planned around your catalog, customers, and operational requirements.",
    benefits: [
      "Sell products online around the clock.",
      "Manage products and categories centrally.",
      "Provide convenient shopping experiences.",
      "Accept online orders and payments through supported gateways.",
      "Track orders and customer enquiries.",
    ],
    features: [
      "Product catalog and category management",
      "Shopping cart and checkout",
      "Payment gateway integration",
      "Order management",
      "Customer account functionality",
      "Responsive storefront design",
    ],
    process: [
      {
        title: "Store Planning",
        description:
          "We review your product catalog, business model, payment needs, and shipping requirements.",
      },
      {
        title: "Store Design",
        description:
          "We design product pages, category pages, cart, and checkout experiences.",
      },
      {
        title: "Development",
        description:
          "We implement store functionality, product management, and required integrations.",
      },
      {
        title: "Testing and Launch",
        description:
          "We test product flows, checkout, payments, and order management before launch.",
      },
    ],
    whyChooseUs:
      "We focus on user-friendly shopping experiences and practical ecommerce functionality that supports day-to-day store operations.",
    faqs: [
      {
        question: "Can customers pay online?",
        answer:
          "Yes. Payment gateway integration can be included based on the selected provider and business requirements.",
      },
      {
        question: "Can I manage products myself?",
        answer:
          "Yes. The ecommerce platform can provide product and order management through an administration dashboard.",
      },
      {
        question: "Can you build a custom ecommerce website?",
        answer:
          "Yes. We can develop a custom store or use an appropriate ecommerce platform depending on your requirements.",
      },
    ],
  },
  {
    id: 17,
    title: "CMS Design",
    slug: "cms-website-design-development",
    description:
      "Content-managed websites built for teams who need to publish and update content quickly, without a developer.",
    icon: Layers,
    imageUrl: "assets/img/icons/service-icon1.svg",
    category: "Web Design & Development",
    subtitle: "Manage Your Website Content With Ease",
    overview:
      "We create content management system websites that allow businesses and teams to manage website content through an administration interface. The solution is planned around your publishing workflow and content structure.",
    benefits: [
      "Update website content without editing code.",
      "Organize pages and media centrally.",
      "Support multiple content types.",
      "Improve publishing workflows.",
      "Scale website content as the business grows.",
    ],
    features: [
      "CMS platform setup",
      "Custom page structures",
      "Content type configuration",
      "Admin dashboard setup",
      "Media management",
      "Role and permission configuration where supported",
    ],
    process: [
      {
        title: "Content Planning",
        description:
          "We understand the types of content your team needs to publish and manage.",
      },
      {
        title: "CMS Selection",
        description:
          "We identify a suitable content management platform for your requirements.",
      },
      {
        title: "Configuration",
        description:
          "We configure page structures, content types, and administration features.",
      },
      {
        title: "Training and Launch",
        description:
          "We test publishing workflows and explain how to manage website content.",
      },
    ],
    whyChooseUs:
      "We build content management solutions around your team's actual publishing requirements and day-to-day workflows.",
    faqs: [
      {
        question: "What is a CMS website?",
        answer:
          "A CMS website uses a content management system to create, edit, organize, and publish website content.",
      },
      {
        question: "Can multiple people manage website content?",
        answer:
          "Yes. Many CMS platforms support user roles and permissions for different team members.",
      },
      {
        question: "Which CMS platforms can be used?",
        answer:
          "The platform depends on your requirements and may include WordPress or a custom content management solution.",
      },
    ],
  },
  {
    id: 18,
    title: "Shopify Store",
    slug: "shopify-website-design-development",
    description:
      "Custom Shopify storefronts built to sell — theme customization, app integrations, and conversion-focused layouts.",
    icon: ShoppingCart,
    imageUrl: "assets/img/icons/service-icon2.svg",
    category: "Web Design & Development",
    subtitle: "Launch and Grow Your Shopify Online Store",
    overview:
      "We create Shopify storefronts for businesses that want to sell products online using Shopify's ecommerce platform. Our service includes storefront design, theme customization, product setup, and suitable integrations.",
    benefits: [
      "Launch an online store using Shopify.",
      "Manage products and orders through one platform.",
      "Customize storefront appearance.",
      "Integrate supported ecommerce applications.",
      "Provide a structured shopping experience.",
    ],
    features: [
      "Shopify store setup",
      "Theme customization",
      "Product and collection setup",
      "Payment and shipping configuration",
      "Shopify app integration",
      "Responsive storefront optimization",
    ],
    process: [
      {
        title: "Store Requirements",
        description:
          "We understand your products, brand, target audience, and store requirements.",
      },
      {
        title: "Shopify Configuration",
        description:
          "We configure the store, theme, products, and essential settings.",
      },
      {
        title: "Customization",
        description:
          "We customize the storefront and integrate agreed applications and features.",
      },
      {
        title: "Store Launch",
        description:
          "We test the shopping journey and prepare the store for launch.",
      },
    ],
    whyChooseUs:
      "We create Shopify stores with attention to storefront usability, product presentation, and practical store management.",
    faqs: [
      {
        question: "Do I need a Shopify account?",
        answer:
          "Yes. A Shopify account is required to operate a Shopify store. Subscription fees are separate from development costs.",
      },
      {
        question: "Can you customize my Shopify theme?",
        answer:
          "Yes. We can customize supported themes and storefront sections according to your requirements.",
      },
      {
        question: "Can you add products to my store?",
        answer:
          "Yes. Product and collection setup can be included based on the agreed project scope.",
      },
    ],
  },
  {
    id: 19,
    title: "Magento",
    slug: "magento-website-design",
    description:
      "Scalable Magento development for growing ecommerce brands that need advanced catalog and inventory control.",
    icon: Store,
    imageUrl: "assets/img/icons/service-icon3.svg",
    category: "Web Design & Development",
    subtitle: "Scalable Ecommerce Development With Magento",
    overview:
      "We provide Magento ecommerce development for businesses that need advanced product catalogs, customized shopping experiences, and flexible store functionality. Development is planned around operational complexity and integration requirements.",
    benefits: [
      "Support large and complex product catalogs.",
      "Customize ecommerce functionality.",
      "Build flexible product and category structures.",
      "Integrate suitable business systems.",
      "Support growing ecommerce operations.",
    ],
    features: [
      "Magento store development",
      "Theme customization",
      "Catalog configuration",
      "Custom module development",
      "Payment and shipping integrations",
      "Performance and functionality testing",
    ],
    process: [
      {
        title: "Technical Assessment",
        description:
          "We review store requirements, catalog complexity, integrations, and hosting considerations.",
      },
      {
        title: "Architecture Planning",
        description:
          "We plan the Magento configuration and required customizations.",
      },
      {
        title: "Development",
        description:
          "We implement the storefront, catalog, and agreed ecommerce functionality.",
      },
      {
        title: "Testing and Deployment",
        description:
          "We test important shopping workflows and prepare the store for deployment.",
      },
    ],
    whyChooseUs:
      "We approach Magento projects with attention to ecommerce workflows, customization requirements, and long-term maintainability.",
    faqs: [
      {
        question: "What is Magento used for?",
        answer:
          "Magento, including Adobe Commerce, is an ecommerce platform used to build and manage online stores.",
      },
      {
        question: "Can Magento support large catalogs?",
        answer:
          "Magento is designed to support complex ecommerce catalogs, subject to suitable architecture and configuration.",
      },
      {
        question: "Can you customize Magento functionality?",
        answer:
          "Yes. Customization options depend on the platform version, project requirements, and available integrations.",
      },
    ],
  },
  {
    id: 20,
    title: "PHP Development",
    slug: "php-development",
    description:
      "Custom PHP-based websites and web applications built to your exact functional and performance requirements.",
    icon: Code,
    imageUrl: "assets/img/icons/service-icon4.svg",
    category: "Web Design & Development",
    subtitle: "Custom PHP Websites and Web Applications",
    overview:
      "Our PHP development service helps businesses build dynamic websites, custom portals, dashboards, and web applications. We plan the backend architecture and database structure around the required functionality.",
    benefits: [
      "Build custom business functionality.",
      "Connect websites to MySQL databases.",
      "Develop dynamic dashboards and portals.",
      "Automate business workflows.",
      "Extend existing PHP applications.",
    ],
    features: [
      "Custom PHP website development",
      "MySQL database integration",
      "Admin dashboard development",
      "REST API integration",
      "Authentication and user management",
      "Existing PHP application maintenance",
    ],
    process: [
      {
        title: "Requirement Analysis",
        description:
          "We identify business workflows, user roles, features, and database requirements.",
      },
      {
        title: "Database and Architecture",
        description:
          "We plan database tables, application structure, and backend functionality.",
      },
      {
        title: "Development",
        description:
          "We build the required PHP modules, frontend pages, and database integrations.",
      },
      {
        title: "Testing and Delivery",
        description:
          "We test the application, fix issues, and prepare it for deployment.",
      },
    ],
    whyChooseUs:
      "We build PHP solutions around practical business requirements, with a focus on maintainable code and reliable database functionality.",
    faqs: [
      {
        question: "Can you build a dynamic PHP website?",
        answer:
          "Yes. PHP can be used to develop dynamic websites, portals, dashboards, and database-driven applications.",
      },
      {
        question: "Can PHP connect to MySQL?",
        answer:
          "Yes. PHP applications commonly use MySQL or compatible database systems.",
      },
      {
        question: "Can you maintain an existing PHP website?",
        answer:
          "Yes. Existing PHP applications can be reviewed, updated, and extended depending on their architecture.",
      },
    ],
  },
  {
    id: 21,
    title: "ASP.NET",
    slug: "asp.net-development",
    description:
      "Robust ASP.NET web applications for businesses that need enterprise-grade security and scalability.",
    icon: Monitor,
    imageUrl: "assets/img/icons/service-icon15.svg",
    category: "Web Design & Development",
    subtitle: "Build Modern and Scalable ASP.NET Applications",
    overview:
      "We develop ASP.NET web applications for businesses that need structured backend systems, database-driven functionality, and integrations with existing business tools. Solutions are planned around security, maintainability, and scalability.",
    benefits: [
      "Develop structured business applications.",
      "Build database-driven functionality.",
      "Integrate with existing systems.",
      "Support role-based application workflows.",
      "Create maintainable backend solutions.",
    ],
    features: [
      "ASP.NET application development",
      "C# backend development",
      "API development and integration",
      "Database connectivity",
      "Authentication and authorization",
      "Application testing and maintenance",
    ],
    process: [
      {
        title: "Requirements",
        description:
          "We understand application workflows, users, integrations, and technical requirements.",
      },
      {
        title: "Application Planning",
        description:
          "We define the application architecture, database structure, and implementation approach.",
      },
      {
        title: "Development",
        description:
          "We develop backend modules, APIs, and required user-facing functionality.",
      },
      {
        title: "Testing and Deployment",
        description:
          "We test the application and prepare the solution for deployment.",
      },
    ],
    whyChooseUs:
      "We focus on structured application development, integration requirements, and maintainable solutions for business workflows.",
    faqs: [
      {
        question: "What is ASP.NET used for?",
        answer:
          "ASP.NET is a Microsoft framework for building web applications, APIs, and backend services.",
      },
      {
        question: "Can ASP.NET connect to databases?",
        answer:
          "Yes. ASP.NET applications can connect to supported databases using suitable data access technologies.",
      },
      {
        question: "Can you build custom business applications?",
        answer:
          "Yes. Custom portals, dashboards, APIs, and workflow-based applications can be developed based on project requirements.",
      },
    ],
  },
  {
    id: 22,
    title: "Mobile Apps",
    slug: "mobile-application-development",
    description:
      "Native and cross-platform mobile apps designed for a smooth user experience on both iOS and Android.",
    icon: Smartphone,
    imageUrl: "assets/img/icons/service-icon16.svg",
    category: "Web Design & Development",
    subtitle: "Mobile Applications Designed Around Your Users",
    overview:
      "We plan and develop mobile application solutions for businesses that want to provide services, information, and digital experiences through smartphones. The approach depends on required features, platforms, and integration needs.",
    benefits: [
      "Make your services accessible through mobile devices.",
      "Provide convenient user experiences.",
      "Support customer engagement.",
      "Integrate with backend systems and APIs.",
      "Build features around business workflows.",
    ],
    features: [
      "Mobile application planning",
      "iOS and Android development planning",
      "Cross-platform application development",
      "API and backend integration",
      "User authentication",
      "Application testing and release preparation",
    ],
    process: [
      {
        title: "App Discovery",
        description:
          "We understand your app idea, target users, features, and platform requirements.",
      },
      {
        title: "UI/UX Planning",
        description:
          "We plan user flows, screens, and application navigation.",
      },
      {
        title: "Development",
        description:
          "We build the application and connect required backend services.",
      },
      {
        title: "Testing and Release",
        description:
          "We test application behavior and prepare release requirements for the selected platforms.",
      },
    ],
    whyChooseUs:
      "We approach mobile projects with a focus on practical features, intuitive navigation, and integration with your business systems.",
    faqs: [
      {
        question: "Can you develop apps for Android and iOS?",
        answer:
          "The development approach can support Android, iOS, or both, depending on the selected technology and project scope.",
      },
      {
        question: "Can a mobile app connect to my website?",
        answer:
          "Yes. Mobile applications can connect to website backends and APIs to share data and functionality.",
      },
      {
        question: "Do you help with app testing?",
        answer:
          "Yes. Testing can cover functionality, usability, device compatibility, and integration behavior.",
      },
    ],
  },
];
