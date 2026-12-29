import * as React from "react";
import { Link, useLocation } from "wouter";
import {
  Menu,
  Phone,
  Building2,
  ChevronRight,
  Search,
  Facebook,
  Pencil,
  Link2,
  Star,
  ChartNoAxesCombined,
  FilePenLine,
  Monitor,
  PanelTop,
  PanelsTopLeft,
  Globe,
  Smartphone,
  ShoppingCart,
  Layers,
  Atom,
  ShoppingBag,
  Component,
  Database,
  Code,
  X,
} from "lucide-react";
import logo from "../../../public/logo-new.png";
// ==========================================================
// REUSABLE NAV DROPDOWN COMPONENT
// ==========================================================

function NavDropdown({
  title,
  href,
  items,
}: {
  title: string;
  href: string;
  items: { name: string; href: string }[];
}) {
  return (
    <div className="relative group/nav">
      <Link
        href={href}
        className="flex items-center gap-1 text-sm font-medium hover:text-secondary py-3"
      >
        {title}
        <ChevronRight className="w-4 h-4 rotate-90 transition-transform group-hover/nav:rotate-[270deg]" />
      </Link>

      <div className="absolute left-0 top-full pt-2 w-64 opacity-0 invisible translate-y-2 group-hover/nav:opacity-100 group-hover/nav:visible group-hover/nav:translate-y-0 group-focus-within/nav:opacity-100 group-focus-within/nav:visible transition-all duration-200 z-[100]">
        <div className="bg-white border border-gray-200 rounded-lg shadow-xl py-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-5 py-3 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================================
// MOBILE ACCORDION COMPONENT
// ==========================================================

function MobileDropdown({
  title,
  href,
  items,
  active,
  onToggle,
}: {
  title: string;
  href: string;
  items: { name: string; href: string }[];
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border/50 pb-2">
      <div className="flex items-center justify-between">
        <Link
          href={href}
          className="text-base font-medium py-2 text-foreground"
        >
          {title}
        </Link>

        <button
          type="button"
          onClick={onToggle}
          aria-label={`Toggle ${title} dropdown`}
          aria-expanded={active}
          className="p-2"
        >
          <ChevronRight
            className={`w-5 h-5 transition-transform ${
              active ? "rotate-90" : ""
            }`}
          />
        </button>
      </div>

      {active && (
        <div className="ml-4 flex flex-col">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 text-sm text-muted-foreground hover:text-secondary"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ==========================================================
// MAIN NAVBAR
// ==========================================================

export function Navbar() {
  const [location] = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const [mobileDropdown, setMobileDropdown] = React.useState<string | null>(
    null,
  );

  const [mobileCalculatorOpen, setMobileCalculatorOpen] = React.useState(false);

  // ========================================================
  // MAIN NAVIGATION LINKS
  // ========================================================

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "Services" },
    { href: "/gallery", label: "Hire Full Time" },
  ];

  // ========================================================
  // SERVICES MEGA MENU DATA
  // ========================================================

  const serviceGroups = [
  {
    title: "DIGITAL MARKETING",
    items: [
      { name: "SEO", icon: Search, href: "/seo-services" },
      {
        name: "Social Media",
        icon: Facebook,
        href: "/social-media-marketing-services",
      },
      {
        name: "Content",
        icon: Pencil,
        href: "/content-marketing-strategy-services",
      },
      {
        name: "Link Building",
        icon: Link2,
        href: "/link-building-service",
      },
      {
        name: "Reputation",
        icon: Star,
        href: "/online-reputation-management-services",
      },
      {
        name: "Conversion",
        icon: ChartNoAxesCombined,
        href: "/conversion-rate-optimization",
      },
      {
        name: "Guest Posting",
        icon: FilePenLine,
        href: "/guest-posting-services",
      },
      {
        name: "Gambling",
        icon: FilePenLine,
        href: "/gambling-seo-services",
      },
      {
        name: "Casino SEO",
        icon: FilePenLine,
        href: "/casino-seo-services",
      },
      {
        name: "Pay Per Click",
        icon: FilePenLine,
        href: "/ppc-services",
      },
    ],
  },

  {
    title: "WEB DESIGN",
    items: [
      {
        name: "Website Design",
        icon: Monitor,
        href: "/website-design-packages",
      },
      {
        name: "Landing Page",
        icon: PanelTop,
        href: "/landing-pages-design",
      },
      {
        name: "UI UX Design",
        icon: PanelsTopLeft,
        href: "/ui-ux-design-services-company",
      },
      {
        name: "WordPress",
        icon: Globe,
        href: "/wordpress-website-design-development",
      },
      {
        name: "Mobile Website",
        icon: Smartphone,
        href: "/responsive-web-design-services",
      },
      {
        name: "Ecommerce",
        icon: ShoppingCart,
        href: "/ecommerce-website-design-development",
      },
      {
        name: "CMS Design",
        icon: Layers,
        href: "/cms-website-design-development",
      },
      {
        name: "Casino Website",
        icon: Layers,
        href: "/casino-gambling-website-design-services",
      },
      {
        name: "Shopify Store",
        icon: Layers,
        href: "/shopify-website-design-development",
      },
    ],
  },

  {
    title: "WEB DEVELOPMENT",
    items: [
      {
        name: "React Website",
        icon: Atom,
        href: "/react-website-development",
      },
      {
        name: "Shopify",
        icon: ShoppingBag,
        href: "/shopify-website-design-development",
      },
      {
        name: "Magento",
        icon: Component,
        href: "/magento-website-design",
      },
      {
        name: "WordPress",
        icon: Globe,
        href: "/wordpress-website-design-development",
      },
      {
        name: "Ecommerce",
        icon: ShoppingCart,
        href: "/ecommerce-website-design-development",
      },
      {
        name: "CMS Website",
        icon: Database,
        href: "/cms-website-design-development",
      },
      {
        name: "PHP Website",
        icon: Code,
        href: "/php-development",
      },
      {
        name: "ASP .NET",
        icon: Code,
        href: "/asp.net-development",
      },
      {
        name: "Mobile Apps",
        icon: Code,
        href: "/mobile-application-development",
      },
    ],
  },
];

  // ========================================================
  // SEO DROPDOWN DATA
  // ========================================================

 const seoItems = [
  {
    name: "SEO for Ecommerce",
    href: "/ecommerce-seo-services-packages",
  },
  {
    name: "SEO for B2B",
    href: "/b2b-seo-services",
  },
  {
    name: "SEO for B2C",
    href: "/b2c-seo-services",
  },
  {
    name: "SEO for SMBs",
    href: "/seo-service-small-medium-business",
  },
  {
    name: "SEO for Perplexity",
    href: "/perplexity-seo-services",
  },
  {
    name: "SEO for ChatGPT",
    href: "/chatGPT-seo-services",
  },
  {
    name: "SEO for Gemini",
    href: "/Gemini-seo-services",
  },
];

  // ========================================================
  // PACKAGES DROPDOWN DATA
  // ========================================================

 const packageItems = [
  {
    name: "SEO Pricing",
    href: "/seo-pricing-plans-packages",
  },
  {
    name: "Local SEO",
    href: "/local-seo-pricing-plans-packages",
  },
  {
    name: "Social Media",
    href: "/social-media-marketing-packages",
  },
  {
    name: "Link Building",
    href: "/link-building-packages",
  },
  {
    name: "Guest Posting",
    href: "/guest-posting-services",
  },
  {
    name: "Web Design",
    href: "/website-design-packages",
  },
  {
    name: "Website Maintenance",
    href: "/website-maintenance-services",
  },
];

  // ========================================================
  // WHO WE ARE DROPDOWN DATA
  // ========================================================

  const aboutItems = [
    { name: "About Us", href: "/about" },
    // { name: "Index 2", href: "/homeDirect" }, 
    { name: "Portfolio", href: "/gallery" },
    { name: "Blog", href: "/blogs" },
    { name: "SEO Results", href: "/seo-results" },
    { name: "Testimonials", href: "/testimonials" },
  ];

  // ========================================================
  // CLOSE MOBILE MENU ON ROUTE CHANGE
  // ========================================================

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
    setMobileDropdown(null);
    setMobileCalculatorOpen(false);
  }, [location]);

  // ========================================================
  // MOBILE DROPDOWN TOGGLE
  // ========================================================

  const toggleMobileDropdown = (name: string) => {
    setMobileDropdown((current) => (current === name ? null : name));
  };

  // ========================================================
  // NAVBAR JSX
  // ========================================================

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-border shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* ==================================================
              LOGO
          ================================================== */}

          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src={logo}
              alt="Quikseo Logo"
              className="h-12 w-auto"
            />
          </Link>

          {/* ==================================================
              DESKTOP NAVIGATION
          ================================================== */}

          <nav className="hidden lg:flex items-center gap-6">
            {/* HOME */}

            <Link href="/" className="text-sm font-medium hover:text-secondary">
              Home
            </Link>

            {/* ==================================================
                SERVICES MEGA MENU
            ================================================== */}

            <div className="group/services">
              <Link
                href="/services"
                className="flex items-center gap-1 text-sm font-medium hover:text-secondary py-3"
              >
                Services
                <ChevronRight className="w-4 h-4 rotate-90" />
              </Link>

              <div
                className="
                  fixed top-20 left-0 w-full
                  pt-4 px-6
                  opacity-0 invisible
                  group-hover/services:opacity-100
                  group-hover/services:visible
                  group-focus-within/services:opacity-100
                  group-focus-within/services:visible
                  transition-all duration-300
                  z-[100]
                "
              >
                <div
                  className="
                    mx-auto max-w-[1180px]
                    grid grid-cols-3 gap-6
                    bg-white p-5 rounded-xl
                    border border-gray-200 shadow-2xl
                  "
                >
                  {serviceGroups.map((group) => (
                    <div key={group.title} className="border rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 border-b-2 border-amber-500 pb-3 mb-3">
                        {group.title}
                      </h3>

                      <div className="max-h-[350px] overflow-y-auto">
                        {group.items.map((item) => {
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="flex items-center gap-3 py-3 px-2 rounded-md text-gray-800 hover:bg-amber-50 hover:text-amber-600"
                            >
                              <Icon className="w-5 h-5" />
                              {item.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ==================================================
                SEO DROPDOWN
            ================================================== */}

            <NavDropdown title="SEO" href="/seo-services" items={seoItems} />

            {/* ==================================================
                PACKAGES DROPDOWN
            ================================================== */}

            <NavDropdown
              title="Packages"
              href="/seo-pricing-plans-packages"
              items={packageItems}
            />

            {/* ==================================================
                WHO WE ARE DROPDOWN
            ================================================== */}

            <NavDropdown title="Who We Are" href="/about" items={aboutItems} />

            {/* HIRE FULL TIME */}

            <Link
              href="/hire-full-time-resource"
              className="text-sm font-medium hover:text-secondary"
            >
              Hire Full Time
            </Link>

            {/* ==================================================
                CALCULATOR DROPDOWN
            ================================================== */}

            <div className="relative group/calculator">
              <button
                type="button"
                className="flex items-center gap-1 text-sm font-medium hover:text-secondary py-3"
              >
                Calculator
                <ChevronRight className="w-4 h-4 rotate-90" />
              </button>

              <div className="absolute left-0 top-full pt-2 w-56 opacity-0 invisible translate-y-2 group-hover/calculator:opacity-100 group-hover/calculator:visible group-hover/calculator:translate-y-0 group-focus-within/calculator:opacity-100 group-focus-within/calculator:visible transition-all duration-200 z-50">
                <div className="bg-white border rounded-lg shadow-lg">
                  <Link
                    href="/emi-calculator"
                    className="block px-4 py-3 text-sm hover:bg-gray-50"
                  >
                    EMI Calculator
                  </Link>

                  <Link
                    href="/cost-calculator"
                    className="block px-4 py-3 text-sm hover:bg-gray-50 border-t"
                  >
                    Cost Calculator
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* ==================================================
              DESKTOP CONTACT SECTION
          ================================================== */}

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 mr-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="w-4 h-4 text-primary" />
              </div>

              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                  Call Us Now
                </span>

                <span className="text-sm font-semibold text-primary">
                  +91 98765 43210
                </span>
              </div>
            </div>

            <Link
              href="/get-quote"
              className="inline-flex h-10 items-center justify-center rounded-md bg-secondary px-6 text-sm font-medium text-secondary-foreground shadow transition-colors hover:bg-secondary/90"
            >
              Get Quote
            </Link>
          </div>

          {/* ==================================================
              MOBILE MENU BUTTON
          ================================================== */}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-primary" />
            ) : (
              <Menu className="h-6 w-6 text-primary" />
            )}
          </button>
        </div>
      </div>

      {/* ======================================================
          MOBILE NAVIGATION
      ====================================================== */}

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-border px-4 py-4 space-y-4">
          <nav className="flex flex-col space-y-3">
            {/* HOME */}

            <Link
              href="/"
              className="text-base font-medium py-2 border-b border-border/50"
            >
              Home
            </Link>

            {/* ==================================================
                MOBILE SERVICES
            ================================================== */}

            <div className="border-b border-border/50 pb-3">
              <div className="flex items-center justify-between">
                <Link
                  href="/about"
                  className="text-base font-medium py-2 text-foreground"
                >
                  Services
                </Link>

                <button
                  type="button"
                  onClick={() => toggleMobileDropdown("services")}
                  aria-expanded={mobileDropdown === "services"}
                  aria-label="Toggle services"
                  className="p-2"
                >
                  <ChevronRight
                    className={`w-5 h-5 transition-transform ${
                      mobileDropdown === "services" ? "rotate-90" : ""
                    }`}
                  />
                </button>
              </div>

              {mobileDropdown === "services" && (
                <div className="mt-2">
                  {serviceGroups.map((group) => (
                    <div key={group.title} className="mt-3">
                      <h3 className="text-xs font-bold tracking-wider text-gray-500 mb-2">
                        {group.title}
                      </h3>

                      <div className="ml-2 flex flex-col">
                        {group.items.map((item) => {
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="flex items-center gap-3 py-2 text-sm text-muted-foreground hover:text-secondary"
                            >
                              <Icon className="w-4 h-4" />
                              {item.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ==================================================
                MOBILE SEO DROPDOWN
            ================================================== */}

            <MobileDropdown
              title="SEO"
              href="/seo-services"
              items={seoItems}
              active={mobileDropdown === "seo"}
              onToggle={() => toggleMobileDropdown("seo")}
            />

            {/* ==================================================
                MOBILE PACKAGES DROPDOWN
            ================================================== */}

            <MobileDropdown
              title="Packages"
              href="/seo-pricing-plans-packages"
              items={packageItems}
              active={mobileDropdown === "packages"}
              onToggle={() => toggleMobileDropdown("packages")}
            />

            {/* ==================================================
                MOBILE WHO WE ARE DROPDOWN
            ================================================== */}

            <MobileDropdown
              title="Who We Are"
              href="/about"
              items={aboutItems}
              active={mobileDropdown === "about"}
              onToggle={() => toggleMobileDropdown("about")}
            />

            {/* HIRE FULL TIME */}

            <Link
              href="/gallery"
              className="text-base font-medium py-2 border-b border-border/50"
            >
              Hire Full Time
            </Link>

            {/* ==================================================
                MOBILE CALCULATOR
            ================================================== */}

            <div className="border-b border-border/50 pb-2">
              <button
                type="button"
                onClick={() => setMobileCalculatorOpen(!mobileCalculatorOpen)}
                aria-expanded={mobileCalculatorOpen}
                className="flex items-center justify-between w-full text-base font-medium py-2 text-foreground"
              >
                Calculator
                <ChevronRight
                  className={`w-5 h-5 transition-transform ${
                    mobileCalculatorOpen ? "rotate-90" : ""
                  }`}
                />
              </button>

              {mobileCalculatorOpen && (
                <div className="ml-4 flex flex-col">
                  <Link
                    href="/emi-calculator"
                    className="py-2 text-sm text-muted-foreground"
                  >
                    EMI Calculator
                  </Link>

                  <Link
                    href="/cost-calculator"
                    className="py-2 text-sm text-muted-foreground"
                  >
                    Cost Calculator
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* ==================================================
              MOBILE ACTION BUTTONS
          ================================================== */}

          <div className="pt-4 flex flex-col gap-3">
            <Link
              href="/get-quote"
              className="flex h-12 w-full items-center justify-center rounded-md bg-secondary text-secondary-foreground font-medium"
            >
              Get Free Quote
            </Link>

            <Link
              href="/contact"
              className="flex h-12 w-full items-center justify-center rounded-md border border-primary text-primary font-medium"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
