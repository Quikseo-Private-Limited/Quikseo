import { useParams, Link } from "wouter";
import { useGetService } from "@workspace/api-client-react";
import { services } from "@/api/services";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ServiceDetail() {
  const params = useParams();
  const slug = params.slug || "";
  // console.log("Slug:", slug);
  

  // const { data: service, isLoading, isError } = useGetService(slug);
  const service = services.find((item) => item.slug === slug);

const isLoading = false; 

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20">
        <Skeleton className="h-10 w-64 mb-6" />
        <Skeleton className="h-[400px] w-full rounded-xl mb-8" />
        <Skeleton className="h-6 w-full mb-2" />
        <Skeleton className="h-6 w-2/3" />
      </div>
    );
  }

  // Fallback if API fails or returns null
  // const displayService = service || {
  //   title: "Service Details",
  //   description: "Comprehensive details about our premium service offerings. We provide unmatched quality and dedication.",
  //   benefits: ["Expert Team", "Premium Materials", "On-Time Delivery", "Transparent Pricing"]
  // }
  // const displayService = {
  //   title: service?.title ?? "Service Details",
  //   description:
  //     service?.description ??
  //     "Comprehensive details about our premium service offerings. We provide unmatched quality and dedication.",
  //   benefits: service?.benefits ?? [
  //     "Expert Team",
  //     "Premium Materials",
  //     "On-Time Delivery",
  //     "Transparent Pricing",
  //   ],
  // }; 
  // console.log("Service:", service);
      if (!service) {
      return (
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">
            Service Not Found
          </h1>
          <p className="text-muted-foreground mb-6">
            The service you are looking for does not exist.
          </p>
          <Link href="/services">
            <Button>Back to Services</Button>
          </Link>
        </div>
      );
    }

    const displayService = service;

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="bg-muted py-12 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
          </Link>
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-4">
            {displayService.title}
          </h1>
        </div>
      </div>

      {service && (
  <>
    <h1>{service.title}</h1>
    <p>{service.subtitle}</p>
    <p>{service.overview}</p>

    <h2>Benefits</h2>
    {service.benefits.map((item, index) => (
      <p key={index}>{item}</p>
    ))}

    <h2>Our Features</h2>
    {service.features.map((item, index) => (
      <p key={index}>{item}</p>
    ))}

    <h2>Our Process</h2>
    {service.process.map((item, index) => (
      <div key={index}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    ))}

    <h2>Why Choose Us</h2>
    <p>{service.whyChooseUs}</p>

    <h2>Frequently Asked Questions</h2>
    {service.faqs.map((item, index) => (
      <div key={index}>
        <h3>{item.question}</h3>
        <p>{item.answer}</p>
      </div>
    ))}
  </>
)}

      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3">
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-xl leading-relaxed text-foreground mb-8 font-medium">
                {displayService.description}
              </p>
              <p className="mb-6">
                At Quikseo, we understand that every project is
                unique. Our approach is tailored to meet your specific
                requirements, ensuring that the final result is a perfect
                reflection of your vision. We utilize the latest technologies
                and premium materials to guarantee longevity and aesthetic
                appeal.
              </p>
              <h3 className="text-2xl font-heading font-bold text-primary mt-12 mb-6">
                Key Benefits
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {displayService.benefits?.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 bg-muted/50 p-4 rounded-lg border border-border"
                  >
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                    <span className="font-medium text-foreground">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="bg-primary text-white rounded-xl p-8 sticky top-24 shadow-xl">
              <h3 className="text-2xl font-heading font-bold mb-4">
                Ready to start?
              </h3>
              <p className="text-white/80 mb-8 text-sm leading-relaxed">
                Contact our experts today for a free consultation and customized
                quote for your {displayService.title.toLowerCase()} project.
                Contact our experts today for a free consultation and customized
                quote for your{" "}
                {(displayService.title ?? "service").toLowerCase()} project.
              </p>
              <Button
                asChild
                className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground text-base h-12"
              >
                <Link href="/contact">Request a Quote</Link>
              </Button>
              <div className="mt-6 pt-6 border-t border-white/20 text-center">
                <span className="block text-sm text-white/60 mb-2">
                  Or call us directly
                </span>
                <a
                  href="tel:+919876543210"
                  className="text-xl font-bold font-heading"
                >
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
