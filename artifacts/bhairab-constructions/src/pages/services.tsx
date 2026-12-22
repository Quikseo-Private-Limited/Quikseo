import { services } from "@/api/services";
import { Building2, Home, Ruler, HardHat, Wrench, Map } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

const iconMap: Record<string, any> = {
  residential: Home,
  commercial: Building2,
  architecture: Ruler,
  interior: HardHat,
  renovation: Wrench,
  plot: Map,
};

export default function Services() {
  return (
    <div className="flex flex-col w-full pb-20">
      <div className="bg-primary pt-24 pb-20 text-center relative">
        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Our Services
          </h1>

          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Comprehensive construction and real estate solutions.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const IconComponent = iconMap[service.slug] || Building2;

            return (
              <Card
                key={idx}
                className="h-full border-border shadow-sm hover:shadow-lg transition-all"
              >
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-lg bg-primary/5 flex items-center justify-center mb-6">
                    <IconComponent className="w-7 h-7 text-primary" />
                  </div>

                  <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                    {service.title}
                  </h3>

                  <p className="text-muted-foreground mb-6 flex-1">
                    {service.description}
                  </p>

                  {/* <ul className="space-y-2 mb-6">
                    {service.benefits.slice(0, 2).map((benefit, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-sm flex items-center text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-2" />
                        {benefit}
                      </li>
                    ))}
                  </ul> */}

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex h-10 items-center justify-center rounded-md bg-muted px-4 text-sm font-medium text-primary hover:bg-primary hover:text-white transition-colors mt-auto"
                  >
                    View Details
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}