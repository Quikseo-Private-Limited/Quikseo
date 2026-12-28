import * as React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight,
  Building2,
  HardHat,
  Ruler,
  Home as HomeIcon,
  Map,
  Wrench,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  MapPinned,
  ClipboardList,
  PencilRuler,
  Calculator,
  BadgeCheck,
  House,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  useGetSiteStats,
  useListTestimonials,
  useGetFeaturedProjects,
  useListBlogs,
} from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

import heroVilla from "@assets/generated_images/hero-villa.jpg";

import { ServicesNew } from "@/components/ui/servicesNew";
import { services } from "@/api/services";

export default function Home() {
  const { data: stats, isLoading: statsLoading } = useGetSiteStats();
  const { data: testimonials, isLoading: testimonialsLoading } =
    useListTestimonials();
  // For featured projects, we don't have a specific hook but we can use listProjects
  // Wait, the prompt mentions `useGetFeaturedProjects()` hook is available. Let's check api.ts if we missed it.
  // It says "useGetFeaturedProjects() — featured projects for homepage".
  // Actually, I didn't see `useGetFeaturedProjects` in api.ts, I see `useListProjects`.
  // I will use useListProjects({ status: 'completed' }) as fallback if it doesn't exist.
  // Wait, I will use `useListProjects` since it's standard.
  const { data: projects, isLoading: projectsLoading } =
    useGetFeaturedProjectsHookFallback();
  const { data: blogs, isLoading: blogsLoading } = useListBlogs({});

 

  const processSteps = [
    "Consultation",
    "Site Visit",
    "Planning",
    "Design",
    "Estimate",
    "Agreement",
    "Construction",
    "Handover",
  ];
  const procesSteps = [
    {
      title: "Consultation",
      description:
        "Free 30-min call to understand your vision, budget and timeline.",
      icon: MessageCircle,
    },
    {
      title: "Site Visit",
      description:
        "Our engineers assess the plot, soil conditions and local regulations.",
      icon: MapPinned,
    },
    {
      title: "Planning",
      description:
        "Detailed project plan with milestones, material specifications and schedule.",
      icon: ClipboardList,
    },
    {
      title: "Design",
      description:
        "2D floor plans and realistic 3D elevation designs for approval.",
      icon: PencilRuler,
    },
    {
      title: "Estimate",
      description: "Transparent quotation with complete cost breakup.",
      icon: Calculator,
    },
    {
      title: "Agreement",
      description: "Formal contract with clearly defined milestones.",
      icon: BadgeCheck,
    },
    {
      title: "Construction",
      description:
        "Quality-controlled construction with weekly progress updates.",
      icon: Building2,
    },
    {
      title: "Handover",
      description: "Final walkthrough, punch list completion and key handover.",
      icon: House,
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[90dvh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src={heroVilla}
            alt="Luxury Villa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-sm font-semibold tracking-wider mb-6">
              PREMIUM REAL ESTATE DEVELOPERS Quikseo 
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.1] mb-6 shadow-sm">
              Building Your <span className="text-secondary">Dream Home</span>{" "}
              Starts Here.
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
              From plot purchase to architectural design, construction,
              interiors, and final handover — we deliver uncompromising quality
              and luxury.
            </p>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
              Grow Your Business With AI-Powered Marketing
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/get-quote"
                className="inline-flex h-14 items-center justify-center rounded-md bg-secondary px-8 text-base font-semibold text-secondary-foreground shadow-lg transition-all hover:bg-secondary/90 hover:scale-105"
              >
                Get Free Estimate
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-14 items-center justify-center rounded-md bg-white/10 backdrop-blur-md border border-white/20 px-8 text-base font-semibold text-white shadow-lg transition-all hover:bg-white/20 hover:scale-105"
              >
                Book Site Visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-border relative z-20 -mt-10 mx-4 lg:mx-auto max-w-7xl rounded-xl shadow-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
          {statsLoading ? (
            Array(4)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="p-8 flex flex-col items-center justify-center"
                >
                  <Skeleton className="h-10 w-24 mb-2" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))
          ) : (
            <>
              <StatItem
                value={`${stats?.totalProjects || 150}+`}
                label="Projects Completed"
              />
              <StatItem
                value={`${stats?.happyClients || 500}+`}
                label="Happy Clients"
              />
              <StatItem
                value={`${stats?.yearsExperience || 10}+`}
                label="Years Experience"
              />
              <StatItem
                value={`${stats?.teamSize || 25}+`}
                label="Professional Team"
              />
            </>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-secondary font-semibold tracking-wider uppercase text-sm mb-3">
              Our Services
            </h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
              Complete Solutions
            </h3>
            <p className="text-muted-foreground">
              We provide end-to-end solutions under one roof. Our experienced
              team ensures your project is delivered on time, within budget, and
              beyond expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group bg-white">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-lg bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300"> 
                      <service.icon  className="w-7 h-7 text-primary group-hover:text-secondary" />
                    </div>
                    <h4 className="text-xl font-heading font-bold text-foreground mb-3">
                      {service.title}
                    </h4>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <Link
                      href="/services"
                      className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-secondary transition-colors"
                    >
                      Learn more <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="text-center mt-12">
          <Button asChild variant="outline" className="rounded-full px-8 h-12">
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* new service type section */}
      {/* <ServicesNew /> */}

      {/* Construction Process */}
      <section className="bg-[#173768] py-24 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-20">
            <span className="uppercase tracking-[6px] text-secondary text-xs font-bold">
              HOW WE WORK
            </span>

            <h2 className="text-4xl lg:text-6xl font-bold text-white mt-4">
              Our Work Process
            </h2>

            <p className="text-white/70 max-w-3xl mx-auto mt-6 text-lg leading-8">
              A proven 8-step process that has delivered 150+ projects on time,
              within budget, and exceeding expectations.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-0 right-0 border-t border-secondary/50"></div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-10">
              {procesSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="relative text-center"
                  >
                    <div className="relative mx-auto w-fit">
                      <div className="w-20 h-20 rounded-full border-2 border-white bg-[#173768] flex items-center justify-center shadow-lg hover:bg-secondary hover:border-secondary transition-all duration-300 group">
                        <Icon className="w-8 h-8 text-secondary group-hover:text-primary" />
                      </div>

                      <div className="absolute -right-1 -top-1 w-7 h-7 rounded-full bg-secondary text-primary text-xs font-bold flex items-center justify-center shadow">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </div>

                    <h3 className="text-white font-bold mt-5">{step.title}</h3>

                    <p className="text-white/60 text-sm mt-3 leading-6">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* CTA */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-24"
          >
            <div className="rounded-3xl bg-white/5 backdrop-blur border border-white/10 p-8 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-3xl font-bold text-white">
                  Ready to start your project?
                </h3>

                <p className="text-white/70 mt-2">
                  Get a free consultation and cost estimate within 24 hours.
                </p>
              </div>

              <div className="flex gap-4 flex-wrap">
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full h-12 px-8 border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
                >
                  <a href="https://wa.me/919876543210">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Us
                  </a>
                </Button>

                <Button
                  asChild
                  className="rounded-full h-12 px-8 bg-secondary text-primary hover:bg-secondary/90"
                >
                  <Link href="/get-quote">Get Free Estimate</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/3">
              <h2 className="text-secondary font-semibold tracking-wider uppercase text-sm mb-3">
                How We Work
              </h2>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Our Streamlined Construction Process
              </h3>
              <p className="text-muted-foreground mb-8">
                We believe in total transparency. Our proven 8-step process
                ensures you are informed and involved at every stage of your
                dream project.
              </p>
              <Button asChild size="lg" className="rounded-full">
                <Link href="/about">Know More About Us</Link>
              </Button>
            </div>

            <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-4">
              {processSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 relative z-10 group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <span className="font-heading font-bold text-xl">
                      {idx + 1}
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm">{step}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888086225-ee50f68d601b?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
            Ready to Build Your Dream Space?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Get a free consultation and estimate from our expert engineers and
            architects today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="h-14 px-8 text-lg rounded-full"
            >
              <a href="tel:+919876543210">
                <PhoneCall className="mr-2 w-5 h-5" /> Call Now
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="h-14 px-8 text-lg rounded-full bg-green-600 hover:bg-green-700 text-white"
            >
              <a href="https://wa.me/919876543210">
                <MessageCircle className="mr-2 w-5 h-5" /> WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      <br />
      <br />
    </div>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="p-8 flex flex-col items-center justify-center text-center">
      <div className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-2">
        {value}
      </div>
      <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

// Fallback hook since useGetFeaturedProjects isn't in standard API schema.
// Just aliases useListProjects.
import { useListProjects } from "@workspace/api-client-react";
import { Separator } from "@/components/ui/separator";
import Services from "./services";
function useGetFeaturedProjectsHookFallback() {
  return useListProjects({ status: "ongoing" });
}
