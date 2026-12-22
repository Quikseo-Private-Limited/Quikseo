import { useParams, Link } from "wouter"
import { useGetProperty, useSubmitInquiry } from "@workspace/api-client-react"
import { property } from "@/api/properties";


import { MapPin, BedDouble, Bath, Maximize, ArrowLeft, CheckCircle2 } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { toast } from "@/hooks/use-toast"

import prop1 from "@assets/generated_images/property-1.jpg"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export default function PropertyDetail() {
  const params = useParams()
  const id = Number(params.id)
  
  // const { data: property, isLoading } = useGetProperty(id)
  // const submitInquiry = useSubmitInquiry()

  // const { data: property, isLoading } = useGetProperty(id)

    const isLoading = false;

    const displayProperty = property.find((p) => p.id === id);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "I am interested in this property.",
    },
  })

  // function onSubmit(values: z.infer<typeof formSchema>) {
  //   submitInquiry.mutate(
  //     { data: { ...values, service: `Property Inquiry: ${displayProperty.title}` } },
  //     {
  //       onSuccess: () => {
  //         toast({ title: "Inquiry Sent!", description: "We will get back to you shortly." })
  //         form.reset()
  //       },
  //       onError: () => {
  //         toast({ variant: "destructive", title: "Error", description: "Failed to send inquiry." })
  //       }
  //     }
  //   )
  // }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20">
        <Skeleton className="h-[500px] w-full rounded-xl mb-8" />
        <Skeleton className="h-10 w-1/2 mb-4" />
      </div>
    )
  }

  // const displayProperty = property || {
  //   title: "Lakeview Luxury Villa",
  //   type: "Villa",
  //   location: "Salt Lake Sector V, Kolkata",
  //   price: 45000000,
  //   area: 3500,
  //   bedrooms: 4,
  //   bathrooms: 5,
  //   status: "For Sale",
  //   description: "Experience unparalleled luxury in this stunning lakeview villa. Featuring expansive living areas, a private pool, imported marble flooring, and completely integrated smart home technology. Located in one of the city's most prestigious neighborhoods.",
  //   imageUrl: prop1,
  //   amenities: ["Private Pool", "Home Theatre", "Modular Kitchen", "Servant Quarter", "2 Car Parking", "Power Backup"]
  // }

  if (!displayProperty) {
  return (
    <div className="container mx-auto py-20 text-center">
      <h2 className="text-3xl font-bold">Property Not Found</h2>
    </div>
  );
}

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumSignificantDigits: 3
    }).format(price)
  }

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <Link href="/properties" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Properties
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-secondary/20 text-secondary-foreground text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider border border-secondary/30">
                {displayProperty.type}
              </span>
              <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider">
                {displayProperty.status}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-3">
              {displayProperty.title}
            </h1>
            <div className="flex items-center text-muted-foreground text-lg">
              <MapPin className="w-5 h-5 mr-2 text-primary" />
              {displayProperty.location}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Asking Price</div>
            <div className="text-4xl font-heading font-bold text-primary">{formatPrice(displayProperty.price)}</div>
          </div>
        </div>

        <div className="h-[40vh] md:h-[60vh] rounded-2xl overflow-hidden mb-12 shadow-lg">
          <img 
            src={displayProperty.imageUrl || prop1} 
            alt={displayProperty.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 mb-12 border-y border-border py-8">
              {displayProperty.bedrooms && (
                <div className="flex flex-col items-center justify-center text-center p-4">
                  <BedDouble className="w-8 h-8 text-primary mb-2" />
                  <span className="font-bold text-xl">{displayProperty.bedrooms}</span>
                  <span className="text-sm text-muted-foreground">Bedrooms</span>
                </div>
              )}
              {displayProperty.bathrooms && (
                <div className="flex flex-col items-center justify-center text-center p-4">
                  <Bath className="w-8 h-8 text-primary mb-2" />
                  <span className="font-bold text-xl">{displayProperty.bathrooms}</span>
                  <span className="text-sm text-muted-foreground">Bathrooms</span>
                </div>
              )}
              {displayProperty.area && (
                <div className="flex flex-col items-center justify-center text-center p-4">
                  <Maximize className="w-8 h-8 text-primary mb-2" />
                  <span className="font-bold text-xl">{displayProperty.area}</span>
                  <span className="text-sm text-muted-foreground">Sq. Ft.</span>
                </div>
              )}
            </div>

            <h2 className="text-2xl font-heading font-bold text-primary mb-6">Property Description</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground mb-12">
              <p>{displayProperty.description}</p>
            </div>

            <h3 className="text-2xl font-heading font-bold text-primary mb-6">Amenities</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
              {displayProperty.amenities?.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                  <span className="font-medium text-foreground">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Form */}
          <div className="lg:w-1/3">
            <Card className="sticky top-24 border-border shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-xl font-heading font-bold text-primary mb-2">Interested in this property?</h3>
                <p className="text-sm text-muted-foreground mb-6">Fill out the form below and our agent will contact you shortly.</p>
                
                <Form {...form}>
                  {/* <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4"> */}
                  <form  className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+91 98765 43210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email (Optional)</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {/* <Button type="submit" className="w-full h-12" disabled={submitInquiry.isPending}>
                      {submitInquiry.isPending ? "Sending..." : "Send Inquiry"}
                    </Button> */}
                    <Button 
                      type="submit"
                      className="w-full h-12"
                    >
                      Send Inquiry
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
