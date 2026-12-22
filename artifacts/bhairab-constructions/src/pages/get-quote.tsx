import { useSubmitQuote } from "@workspace/api-client-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useState } from "react"
import { CheckCircle2, ChevronRight, Calculator } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { toast } from "@/hooks/use-toast"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  plotSize: z.coerce.number().min(100, "Enter valid plot size"),
  floors: z.coerce.number().min(1, "Minimum 1 floor"),
  constructionType: z.string().min(1, "Select construction type"),
  budget: z.string().optional(),
  location: z.string().optional(),
  notes: z.string().optional(),
})

export default function GetQuote() {
  const [step, setStep] = useState(1)
  const submitQuote = useSubmitQuote()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      plotSize: 0,
      floors: 1,
      constructionType: "",
      budget: "",
      location: "",
      notes: "",
    },
  })

  const handleNext = async () => {
    let valid = false;
    if (step === 1) {
      valid = await form.trigger(["name", "phone", "email"])
    } else if (step === 2) {
      valid = await form.trigger(["plotSize", "floors", "constructionType"])
    } else if (step === 3) {
      valid = await form.trigger(["budget", "location"])
    }
    
    if (valid) {
      setStep(prev => Math.min(prev + 1, 4))
    }
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    submitQuote.mutate(
      { data: values },
      {
        onSuccess: () => {
          toast({ title: "Quote Request Sent!", description: "Our team will contact you with an estimate." })
          setStep(1)
          form.reset()
        },
        onError: () => {
          toast({ variant: "destructive", title: "Error", description: "Failed to send request." })
        }
      }
    )
  }

  const steps = ["Personal Details", "Project Specs", "Budget & Location", "Review"]

  return (
    <div className="flex flex-col w-full pb-20 bg-muted min-h-[calc(100vh-80px)]">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold text-primary mb-4">Get a Free Estimate</h1>
          <p className="text-muted-foreground">Tell us about your project and we'll provide a detailed quote.</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-border -translate-y-1/2 z-0 rounded-full" />
          <div 
            className="absolute top-1/2 left-0 h-1 bg-secondary -translate-y-1/2 z-0 transition-all duration-500 rounded-full" 
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />
          <div className="relative z-10 flex justify-between">
            {steps.map((label, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step > i + 1 ? 'bg-secondary text-secondary-foreground' : step === i + 1 ? 'bg-primary text-white border-4 border-white shadow-md' : 'bg-white border-2 border-border text-muted-foreground'}`}>
                  {step > i + 1 ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                </div>
                <span className={`mt-2 text-xs font-semibold uppercase tracking-wider hidden sm:block ${step >= i + 1 ? 'text-primary' : 'text-muted-foreground'}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Card className="border-none shadow-xl bg-white overflow-hidden">
          <CardContent className="p-0">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                
                <div className="p-8 lg:p-12">
                  {/* Step 1 */}
                  <div className={step === 1 ? "block" : "hidden"}>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Personal Details</h2>
                    <div className="space-y-6">
                      <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Enter your name" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="phone" render={({ field }) => (
                          <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="10-digit number" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                          <FormItem><FormLabel>Email Address (Optional)</FormLabel><FormControl><Input type="email" placeholder="Email" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className={step === 2 ? "block" : "hidden"}>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Project Specifications</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="plotSize" render={({ field }) => (
                          <FormItem><FormLabel>Plot Size (sq. ft.)</FormLabel><FormControl><Input type="number" placeholder="e.g. 1200" {...field} value={field.value || ""} onChange={e => field.onChange(e.target.value)} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="floors" render={({ field }) => (
                          <FormItem><FormLabel>Number of Floors</FormLabel><FormControl><Input type="number" placeholder="e.g. 2" {...field} value={field.value || ""} onChange={e => field.onChange(e.target.value)} /></FormControl><FormMessage /></FormItem>
                        )} />
                      </div>
                      <FormField control={form.control} name="constructionType" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Construction Quality</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger><SelectValue placeholder="Select Quality Standard" /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="standard">Standard (₹1600-1800/sqft)</SelectItem>
                              <SelectItem value="premium">Premium (₹1900-2200/sqft)</SelectItem>
                              <SelectItem value="luxury">Luxury (₹2500+/sqft)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className={step === 3 ? "block" : "hidden"}>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Location & Budget</h2>
                    <div className="space-y-6">
                      <FormField control={form.control} name="location" render={({ field }) => (
                        <FormItem><FormLabel>Project Location/City</FormLabel><FormControl><Input placeholder="e.g. Salt Lake, Kolkata" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="budget" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Estimated Budget Range</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger><SelectValue placeholder="Select Budget" /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Under 50L">Under ₹50 Lakhs</SelectItem>
                              <SelectItem value="50L - 1Cr">₹50 Lakhs - 1 Crore</SelectItem>
                              <SelectItem value="1Cr - 2Cr">₹1 Crore - 2 Crores</SelectItem>
                              <SelectItem value="Above 2Cr">Above ₹2 Crores</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="notes" render={({ field }) => (
                        <FormItem><FormLabel>Additional Requirements (Optional)</FormLabel><FormControl><Textarea placeholder="Any specific requirements like Vastu, Swimming Pool, etc." {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className={step === 4 ? "block" : "hidden"}>
                    <div className="text-center mb-8">
                      <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calculator className="w-8 h-8 text-secondary" />
                      </div>
                      <h2 className="text-2xl font-heading font-bold text-foreground mb-2">Review Your Details</h2>
                      <p className="text-muted-foreground">Please confirm the details before submitting.</p>
                    </div>
                    
                    <div className="bg-muted p-6 rounded-lg space-y-4 text-sm">
                      <div className="grid grid-cols-2 border-b border-border pb-2"><span className="text-muted-foreground">Name:</span> <span className="font-medium text-right">{form.getValues().name}</span></div>
                      <div className="grid grid-cols-2 border-b border-border pb-2"><span className="text-muted-foreground">Phone:</span> <span className="font-medium text-right">{form.getValues().phone}</span></div>
                      <div className="grid grid-cols-2 border-b border-border pb-2"><span className="text-muted-foreground">Plot Size:</span> <span className="font-medium text-right">{form.getValues().plotSize} sq ft</span></div>
                      <div className="grid grid-cols-2 border-b border-border pb-2"><span className="text-muted-foreground">Floors:</span> <span className="font-medium text-right">{form.getValues().floors}</span></div>
                      <div className="grid grid-cols-2"><span className="text-muted-foreground">Quality:</span> <span className="font-medium text-right capitalize">{form.getValues().constructionType}</span></div>
                    </div>
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="bg-muted/50 p-6 lg:px-12 border-t border-border flex justify-between items-center">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setStep(prev => prev - 1)}
                    disabled={step === 1 || submitQuote.isPending}
                  >
                    Back
                  </Button>
                  
                  {step < 4 ? (
                    <Button type="button" onClick={handleNext}>
                      Next Step <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button type="submit" disabled={submitQuote.isPending} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      {submitQuote.isPending ? "Submitting..." : "Submit Request"}
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
