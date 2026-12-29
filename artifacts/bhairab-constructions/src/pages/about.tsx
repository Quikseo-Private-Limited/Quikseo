import {
  CheckCircle2,
  Users,
  Trophy,
  Award,
  ChartLine,
  Lightbulb,
  Globe,
  Handshake,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CalendarDays, Sparkles } from "lucide-react";

import aboutImg from "@assets/generated_images/about-construction.jpg";

const SuccessStories = "https://quikseo.in/assets/img/all-images/smart-digital-strategies.jpg";
// const  aboutImg  = "https://quikseo.in/assets/img/all-images/image-of-man.png";
import FinalCTA from "./components/FinalCTA";
import AboutProcessTabs from "./components/AboutProcessTabs";
import AboutSideTabs from "./components/AboutSideTabs";
import AboutStatsSection from "./components/AboutStatsSection";
const journeyData = [
  {
    year: "2014",
    title: "The Beginning",
    description:
      "Started with a mission to help businesses grow online through SEO, branding, and digital marketing solutions.",
  },
  {
    year: "2016",
    title: "Expanding Services",
    description:
      "Introduced website development, social media marketing, and paid advertising to deliver complete digital solutions.",
  },
  {
    year: "2018",
    title: "Industry Growth",
    description:
      "Successfully worked with brands across ecommerce, healthcare, real estate, education, and technology industries.",
  },
  {
    year: "2020",
    title: "Digital Transformation",
    description:
      "Helped businesses strengthen their online presence with lead generation and performance-focused campaigns.",
  },
  {
    year: "2022",
    title: "Recognition & Trust",
    description:
      "Earned recognition for transparent communication, measurable results, and long-term client partnerships.",
  },
  {
    year: "2024",
    title: "Innovation & Automation",
    description:
      "Integrated AI tools, automation systems, and modern SEO technologies to improve campaign performance.",
  },
  {
    year: "2026",
    title: "Future-Ready Growth",
    description:
      "Continuing to empower businesses with scalable digital strategies, creative experiences, and measurable growth.",
  },
];

const awards = [
  {
    image:
      "https://quikseo.in/assets/img/all-images/new-img/others-img1-h20.png",
    alt: "Top Digital Marketing Agency",
  },
  {
    image:
      "https://quikseo.in/assets/img/all-images/new-img/others-img1-h14.png",
    alt: "SEO Agency Recognition",
  },
  {
    image:
      "https://quikseo.in/assets/img/all-images/new-img/others-img1-h15.png",
    alt: "Award Winning Marketing Agency",
  },
  {
    image:
      "https://quikseo.in/assets/img/all-images/new-img/others-img1-h21.png",
    alt: "Trusted Web Development Company",
  },
  {
    image:
      "https://quikseo.in/assets/img/all-images/new-img/others-img1-h18.png",
    alt: "Best SEO Services Provider",
  },
  {
    image:
      "https://quikseo.in/assets/img/all-images/new-img/others-img1-h19.png",
    alt: "Recognized Digital Agency",
  },
];

export default function About() {
  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Banner */}
      <div className="bg-primary pt-24 pb-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center" />
        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            About Us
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
                ABOUT OUR AGENCY
              </span>
              <h2 className="text-3xl font-heading font-bold text-primary mb-6">
                Helping Brands Grow Faster Through Smart Digital Strategies
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We combine creativity, technology, and performance marketing to
                build brands that stand out online.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                At Quikseo, we help businesses increase visibility, generate
                qualified leads, and achieve measurable growth through
                innovative digital marketing and web solutions. Our team focuses
                on delivering strategies that create long-term business success.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                From SEO and paid advertising to web design and development, we
                provide customized solutions tailored to your goals. Every
                project is driven by data, creativity, and a commitment to
                achieving real results.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-sm">
                    Performance-Driven Strategies
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-sm">
                    Experienced Digital Experts
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-sm">
                    Full-Service Digital Solutions
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-sm">
                    Creative Brand Growth
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-sm">
                    ROI-Focused Campaigns
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-sm">
                    Scalable Business Growth
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      <section className="relative overflow-hidden bg-[#0B0B0D] py-20 md:py-28">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#E63946]/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-5 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* LEFT CONTENT */}
            <div className="lg:col-span-5">
              <div className="max-w-xl">
                {/* Section Badge */}
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="w-8 h-[2px] bg-[#E63946]" />

                  <h5 className="text-[#D4AF37] text-sm font-bold uppercase tracking-[0.2em]">
                    Awards & Recognition
                  </h5>
                </div>

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold leading-tight text-white">
                  Recognized as a{" "}
                  <span className="text-[#E63946]">
                    Trusted & Results-Driven
                  </span>{" "}
                  Digital Marketing Agency
                </h2>

                {/* Description */}
                <p className="mt-6 text-[#A1A1AA] text-base md:text-lg leading-8">
                  Our dedication to innovation, performance, and client success
                  has earned recognition across the digital marketing industry.
                  We are proud to be featured among top agencies for delivering
                  measurable growth and impactful digital solutions.
                </p>

                {/* Button */}
                <div className="mt-9">
                  <a
                    href="/contact"
                    className="group inline-flex items-center gap-3 rounded-full
                  bg-[#E63946] px-7 py-4
                  text-white font-semibold
                  transition-all duration-300
                  hover:bg-[#D4AF37] hover:text-[#0B0B0D]
                  hover:-translate-y-1"
                  >
                    Work With Our Team
                    <ArrowRight
                      size={20}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT AWARD LOGOS */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
                {awards.map((award, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-center
                  min-h-[150px] md:min-h-[180px]
                  rounded-2xl p-5
                  bg-[#171719]
                  border border-white/10
                  transition-all duration-300
                  hover:border-[#D4AF37]/60
                  hover:bg-[#1D1B18]
                  hover:-translate-y-2"
                  >
                    <img
                      src={award.image}
                      alt={award.alt}
                      loading="lazy"
                      className="max-w-full max-h-[110px] md:max-h-[130px]
                    object-contain
                    transition-transform duration-300
                    group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutStatsSection/>
      {/* Vision & Mission */}
      <AboutProcessTabs/>


      <section className="py-20 bg-muted mt-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-secondary font-semibold tracking-wider uppercase text-sm mb-3">
              Accelerating Business Growth
            </h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
              Helping Businesses Grow Faster with Smart Digital Solutions &
              Proven Strategies
            </h3>
            <p className="text-muted-foreground">
              We combine creativity, strategy, and technology to deliver
              measurable growth for businesses. Our team focuses on building
              strong digital experiences that increase visibility, engagement,
              and long-term success.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 1. Experienced Digital Experts */}
            <div className="bg-white p-10 rounded-xl shadow-sm border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                Experienced Digital Experts
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our skilled team brings years of experience in digital
                marketing, branding, web design, and development to help
                businesses achieve real online growth.
              </p>
            </div>

            {/* 2. Performance-Driven Strategies */}
            <div className="bg-white p-10 rounded-xl shadow-sm border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <ChartLine className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                Performance-Driven Strategies
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Every strategy we create is focused on generating measurable
                results, improving ROI, and helping businesses scale efficiently
                in competitive markets.
              </p>
            </div>

            {/* 3. Creative & Innovative Solutions */}
            <div className="bg-white p-10 rounded-xl shadow-sm border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                Creative & Innovative Solutions
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We combine creative thinking with modern technologies to build
                impactful digital experiences that strengthen your brand and
                customer engagement.
              </p>
            </div>

            {/* 4. Complete Digital Services */}
            <div className="bg-white p-10 rounded-xl shadow-sm border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                Complete Digital Services
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                From SEO and PPC to web development and branding, we provide
                comprehensive digital solutions tailored to your unique business
                needs.
              </p>
            </div>

            {/* 5. Transparent Client Partnerships */}
            <div className="bg-white p-10 rounded-xl shadow-sm border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Handshake className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                Transparent Client Partnerships
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We believe in honest communication, clear reporting, and
                long-term relationships built on trust, collaboration, and
                shared success.
              </p>
            </div>

            {/* 6. Focused on Long-Term Growth */}
            <div className="bg-white p-10 rounded-xl shadow-sm border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                Focused on Long-Term Growth
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our goal is not just short-term results but building sustainable
                digital growth strategies that help businesses thrive for years
                to come.
              </p>
            </div>
          </div>
        </div>
      </section>
      <AboutSideTabs />

      <section className="py-20 mt-20 bg-[#f8f9ff] overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Heading */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-pink-500 uppercase tracking-[3px] font-semibold mb-4">
              Our Journey
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Building Digital Success Stories
              <br />
              Since 2014
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed">
              From a passionate startup to a trusted digital growth partner, our
              journey has been shaped by creativity, innovation, and measurable
              results.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* LEFT IMAGE */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="relative">
                <img
                  src={SuccessStories}
                  alt="Years of digital excellence"
                  className="w-full h-[450px] md:h-[600px] object-cover rounded-3xl shadow-2xl"
                />

                {/* Floating Experience Card */}
                <div className="absolute -bottom-8 left-4 md:-left-8 bg-white p-6 md:p-8 rounded-2xl shadow-xl max-w-[240px]">
                  <h3 className="text-5xl font-extrabold text-purple-700 mb-2">
                    12+
                  </h3>

                  <p className="text-gray-500 font-semibold">
                    Years of Digital Excellence
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT TIMELINE */}
            {/* RIGHT SIDE - TIMELINE */}
            <div className="lg:col-span-7 relative">
              {/* Timeline vertical line */}
              <div
                className="absolute left-[20px] md:left-[28px] top-3 bottom-3 w-[2px]"
                style={{
                  background:
                    "linear-gradient(to bottom, #E63946, #D4AF37, rgba(212,175,55,0.15))",
                }}
              />

              <div className="space-y-8 md:space-y-10">
                {journeyData.map((item, index) => (
                  <div key={item.year} className="relative pl-14 md:pl-20">
                    {/* Timeline dot - centered on the line */}
                    <div
                      className="absolute left-[20px] md:left-[28px] top-7
                          -translate-x-1/2 -translate-y-1/2
                          w-4 h-4 rounded-full
                          bg-[#E63946] border-[3px] border-[#0B0B0D]
                          shadow-[0_0_12px_rgba(230,57,70,0.6)]
                          z-10"
                    />

                    {/* Timeline content */}
                    <div
                      className="relative rounded-2xl p-6 md:p-7
                        bg-[#b12e38] border border-white/10
                        transition-all duration-300
                        hover:border-[#D4AF37]/50
                        hover:-translate-y-1
                        group"
                    >
                      {/* Year */}
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="text-sm font-bold tracking-widest
                      text-[#D4AF37]"
                        >
                          {item.year}
                        </span>

                        <div className="h-px flex-1 bg-white/10" />

                        <span
                          className="text-xs text-white/40
                         group-hover:text-[#E63946] transition-colors"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        className="text-xl md:text-2xl font-bold
                    text-white mb-3
                    group-hover:text-[#E63946]
                    transition-colors"
                      >
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[#A1A1AA] leading-7 text-sm md:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <FinalCTA />
       
    </div>
  );
}
