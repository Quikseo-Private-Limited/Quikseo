import { useSubmitInquiry } from "@workspace/api-client-react"
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { toast } from "@/hooks/use-toast"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export default function Contact() {
  const submitInquiry = useSubmitInquiry()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    submitInquiry.mutate(
      { data: { ...values, service: "General Contact" } },
      {
        onSuccess: () => {
          toast({ title: "Message Sent!", description: "We will get back to you shortly." })
          form.reset()
        },
        onError: () => {
          toast({ variant: "destructive", title: "Error", description: "Failed to send message." })
        }
      }
    )
  }

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="bg-primary pt-24 pb-20 text-center relative">
        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Contact Us</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">We'd love to hear from you. Let's discuss your next project.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-12 -translate-y-12 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">
          
          <div className="lg:w-1/3 flex flex-col gap-6">
            <Card className="border-none shadow-md">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Our Office</h3>
                  <p className="text-muted-foreground text-sm">123 Premium Avenue, Salt Lake Sector V, Kolkata, West Bengal 700091</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Call Us</h3>
                  <p className="text-muted-foreground text-sm mb-1">+91 98765 43210</p>
                  <p className="text-muted-foreground text-sm">+91 98765 43211</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Email Us</h3>
                  <p className="text-muted-foreground text-sm">info@bhairabconstructions.com</p>
                  <p className="text-muted-foreground text-sm">sales@bhairabconstructions.com</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:w-2/3">
            <Card className="border-none shadow-xl h-full">
              <CardContent className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <MessageSquare className="w-6 h-6 text-secondary" />
                  <h2 className="text-2xl font-heading font-bold text-foreground">Send a Message</h2>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="h-12" {...field} />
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
                              <Input placeholder="+91 98765 43210" className="h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" className="h-12" {...field} />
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
                          <FormLabel>Your Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="How can we help you?" className="min-h-[150px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="lg" className="w-full md:w-auto h-14 px-8 text-base" disabled={submitInquiry.isPending}>
                      {submitInquiry.isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
      
      {/* Map placeholder */}
      <div className="container mx-auto px-4 lg:px-8 mt-16">
        <div className="h-[400px] bg-muted rounded-xl border border-border flex items-center justify-center text-muted-foreground shadow-inner overflow-hidden relative">
          <div className="absolute inset-0 opacity-20 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Kolkata&zoom=13&size=1200x400&sensor=false')] bg-cover bg-center" />
          <div className="relative z-10 flex flex-col items-center">
            <MapPin className="w-12 h-12 text-primary mb-4 opacity-50" />
            <p className="font-heading text-lg">Interactive Map Integration Here</p>
          </div>
        </div>
      </div>
    </div>
  )
}
