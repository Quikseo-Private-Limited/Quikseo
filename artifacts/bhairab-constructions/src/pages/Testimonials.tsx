import React from "react";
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
  Quote,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import aboutImg from "@assets/generated_images/about-construction.jpg";
const testimonials = [
  {
    text: "We’re seeing consistent growth in new visitors and daily signups, thanks to the strategic SEO efforts delivered by the dedicated Quikseo development and digital marketing team.",
    name: "Hitashi Garg",
    role: "CEO, MrNeeds",
    image: "https://quikseo.in/assets/img/icons/clients1.jpg",
  },
  {
    text: "Quikseo’s performance-driven marketing strategies helped us increase sales, improve engagement, and generate measurable business growth.",
    name: "Ravi Verma",
    role: "Co-Founder, PeopleEasy",
    image: "https://quikseo.in/assets/img/icons/clients2.jpg",
  },
  {
    text: "We found Quikseo while searching for link building services in India. Their team delivered quality backlinks and strong SEO improvements for our business.",
    name: "Francis Burnet",
    role: "Founder, Bent Enterprise",
    image: "https://quikseo.in/assets/img/icons/clients3.jpg",
  },
  {
    text: "Quikseo designed a modern website for our solar products business within budget. Their support team was responsive and professional throughout.",
    name: "Lakshya Tangri",
    role: "CEO, LT Technology",
    image: "https://quikseo.in/assets/img/icons/clients4.jpg",
  },
  {
    text: "Their digital marketing approach significantly improved our online visibility, customer engagement, and lead generation performance.",
    name: "Chhavi Bansal",
    role: "CEO, Brainstack Technologies",
    image: "https://quikseo.in/assets/img/icons/clients5.jpg",
  },
  {
    text: "I want to thank Quikseo for their rapid service. Their design and development team created a website for our mobile app and completed our project within ten days as requested.",
    name: "Imran Khan",
    role: "ZIGAMES, Owner",
    image: "https://quikseo.in/assets/img/icons/clients7.jpg",
  },
  {
    text: "Their SEO and development team consistently exceeded our expectations. Communication, delivery, and support have all been outstanding.",
    name: "Fan Man Wah",
    role: "Owner, MasterLuxury",
    image: "https://quikseo.in/assets/img/icons/clients6.jpg",
  },
];

const Testimonials = () => {
  return (
    <>
      <div>
        <div className="flex flex-col w-full pb-20">
          {/* Hero Banner */}
          <div className="bg-primary pt-24 pb-32 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center" />
            <div className="container relative z-10 mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
                Testimonials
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
                    We combine creativity, technology, and performance marketing
                    to build brands that stand out online.
                  </p>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    At Quikseo, we help businesses increase visibility, generate
                    qualified leads, and achieve measurable growth through
                    innovative digital marketing and web solutions. Our team
                    focuses on delivering strategies that create long-term
                    business success.
                  </p>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    From SEO and paid advertising to web design and development,
                    we provide customized solutions tailored to your goals.
                    Every project is driven by data, creativity, and a
                    commitment to achieving real results.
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

          {/* Testimonials */}
          <section className="relative overflow-hidden bg-[#000000] py-20 md:py-28">
            {/* Background glow */}
            <div
              className="absolute -top-20 left-1/2 -translate-x-1/2
        w-96 h-96 bg-[#E63946]/10 blur-[130px]
        rounded-full pointer-events-none"
            />

            <div className="container mx-auto px-5 lg:px-8 relative z-10">
              {/* Section Heading */}
              <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
                <div className="inline-flex items-center gap-3 mb-5">
                  <span className="w-8 h-[2px] bg-[#E63946]" />

                  <span
                    className="text-[#D4AF37] text-sm font-bold
              uppercase tracking-[0.2em]"
                  >
                    Client Success Stories
                  </span>

                  <span className="w-8 h-[2px] bg-[#E63946]" />
                </div>

                <h2
                  className="text-3xl md:text-5xl font-bold
            text-white leading-tight"
                >
                  Trusted by Businesses
                  <span className="text-[#E63946]">Worldwide</span> Say
                </h2>

                <p className="mt-5 text-[#A1A1AA] text-base md:text-lg leading-8">
                  Real feedback from brands that achieved measurable growth with
                  Quikseo’s SEO, website development, and digital marketing
                  solutions.
                </p>
              </div>

              {/* Testimonial Grid */}
              <div
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3
          gap-6 items-stretch"
              >
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="group relative flex flex-col
                rounded-2xl p-6 md:p-8
                bg-[#171719] border border-white/10
                transition-all duration-300
                hover:border-[#D4AF37]/50
                hover:bg-[#1D1B18]
                hover:-translate-y-2"
                  >
                    {/* Quote Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="flex items-center justify-center
                  w-12 h-12 rounded-xl
                  bg-[#E63946]/10
                  border border-[#E63946]/20"
                      >
                        <Quote className="w-6 h-6 text-[#E63946]" />
                      </div>

                      <span
                        className="text-xs font-semibold
                  tracking-widest text-white/30"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Star Rating */}
                    <div className="flex gap-1 mb-5">
                      {[...Array(5)].map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="w-4 h-4 fill-[#D4AF37]
                      text-[#D4AF37]"
                        />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p
                      className="text-[#C4C4CC] text-sm md:text-base
                leading-7 flex-grow"
                    >
                      “{testimonial.text}”
                    </p>

                    {/* Divider */}
                    <div className="h-px bg-white/10 my-6" />

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        loading="lazy"
                        className="w-14 h-14 rounded-full
                    object-cover border-2 border-[#D4AF37]/40
                    group-hover:border-[#E63946]
                    transition-colors"
                      />

                      <div>
                        <h3
                          className="text-white font-bold text-base
                    group-hover:text-[#D4AF37]
                    transition-colors"
                        >
                          {testimonial.name}
                        </h3>

                        <p className="text-[#A1A1AA] text-sm mt-1">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 text-center">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-heading font-bold mb-6">
                Want to work with the best team?
              </h2>
              <Button asChild size="lg" className="rounded-full">
                <Link href="/contact">Get In Touch Today</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Testimonials;
