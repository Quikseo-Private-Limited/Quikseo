import React from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Building2,
  HardHat,
  Ruler,
  Home as HomeIcon,
  Map,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import residentialImg from "@assets/generated_images/services/residential.jpg";
import commercialImg from "@assets/generated_images/services/commercial.jpg";
import architectureImg from "@assets/generated_images/services/architecture.jpg";
import interiorImg from "@assets/generated_images/services/interior.jpg";
import plotImg from "@assets/generated_images/services/plots.jpg";
import renovationImg from "@assets/generated_images/services/renovation.jpg";

export const ServicesNew = () => {
  function ServiceCard({ service }: any) {
    const Icon = service.icon;

    return (
      <Card className="rounded-3xl overflow-hidden group">
        <div className="relative">
          <img
            src={service.image}

            className="h-40 w-full object-cover group-hover:scale-110 transition duration-700"
          />

          <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center">
            <Icon className="text-secondary w-5 h-5" />
          </div>
        </div>

        <CardContent className="p-6">
          <h3 className="font-bold text-xl">{service.title}</h3>

          <p className="text-muted-foreground mt-3 text-sm">
            {service.description}
          </p>

          <Link
            href={service.href}

            className="inline-flex items-center mt-5 text-secondary font-semibold"
          >
            Read More
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </CardContent>
      </Card>
    );
  }

  function RenovationCard() {
    return (
      <Card className="rounded-3xl overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <img
            src={renovationImg}

            className="w-full h-full object-cover"
          />

          <div className="p-10">
            <h3 className="text-3xl font-bold">Renovation & Remodeling</h3>

            <p className="mt-4 text-muted-foreground">
              Breathe new life into existing spaces with structural upgrades,
              interior renovations and premium finishes.
            </p>

            <div className="flex gap-2 flex-wrap mt-6">
              <span className="badge">Kitchen</span>

              <span className="badge">Bathroom</span>

              <span className="badge">Structural</span>
            </div>

            <Button asChild className="mt-8 rounded-full">
              <Link href="/services/renovation-remodeling">
                View Renovation Services
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  function ServiceLargeCard({ service }: any) {
    const Icon = service.icon;

    return (
      <Card className="overflow-hidden rounded-3xl h-full group">
        <div className="relative overflow-hidden">
          <img
            src={service.image}

            className="h-[420px] w-full object-cover group-hover:scale-110 transition duration-700"
          />

          <div className="absolute top-5 left-5 w-12 h-12 rounded-full bg-black/60 backdrop-blur flex items-center justify-center">
            <Icon className="text-secondary" />
          </div>
        </div>

        <CardContent className="p-8">
          <h3 className="text-2xl font-bold">{service.title}</h3>

          <p className="text-muted-foreground mt-4">{service.description}</p>

          <div className="flex flex-wrap gap-2 mt-5">
            {service.tags?.map((tag: any) => (
              <span
                key={tag}

                className="text-xs px-3 py-1 rounded-full bg-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href={service.href}

            className="inline-flex items-center mt-6 font-semibold text-secondary"
          >
            Explore Service
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </CardContent>
      </Card>
    );
  }

  const servicesNeww = [
    {
      title: "Residential Construction",
      description:
        "Custom homes built to your vision—from foundation to finishing with precision engineering.",
      image: residentialImg,
      icon: HomeIcon,
      tags: ["Villas", "Bungalows", "Apartments"],
      href: "/services/residential-construction",
      large: true,
    },
    {
      title: "Commercial Construction",
      description:
        "Office complexes, retail spaces and commercial buildings designed for performance.",
      image: commercialImg,
      icon: Building2,
      href: "/services/commercial-construction",
    },
    {
      title: "Architecture & Design",
      description:
        "2D plans and realistic 3D elevations before construction begins.",
      image: architectureImg,
      icon: Ruler,
      href: "/services/architecture-design",
    },
    {
      title: "Interior Design",
      description:
        "Luxury interiors crafted with premium materials and modern aesthetics.",
      image: interiorImg,
      icon: HardHat,
      href: "/services/interior-design",
    },
    {
      title: "Plot Buy & Sell",
      description:
        "Verified plots with legal verification and complete documentation.",
      image: plotImg,
      icon: Map,
      href: "/services/plot-buy-sell",
    },
  ];
  return (
    <div>
      <>
        <section className="py-24 bg-[#f8f8f8]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex justify-between flex-col lg:flex-row gap-8 mb-16">
              <div>
                <p className="uppercase tracking-[5px] text-secondary text-xs font-bold">
                  WHAT WE BUILD
                </p>

                <h2 className="text-5xl font-bold text-primary mt-4 leading-tight">
                  Complete Construction &
                  <br />
                  Real Estate Solutions
                </h2>
              </div>

              <p className="max-w-lg text-muted-foreground leading-8">
                From architectural drawings to final handover, every service
                under one roof—delivered by specialists who've completed 150+
                projects.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:row-span-2">
                <ServiceLargeCard service={servicesNeww[0]} />
              </div>

              {servicesNeww.slice(1).map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>

            <div className="mt-8">
              <RenovationCard />
            </div>

            <div className="text-center mt-12">
              <Button
                asChild
                variant="outline"
                className="rounded-full px-8 h-12"
              >
                <Link href="/services">
                  View All Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </>
    </div>
  );
};

export default ServicesNew;
