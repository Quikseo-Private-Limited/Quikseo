import { useState } from "react"
import { Briefcase, Building, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Careers() {
  const jobs = [
    { title: "Senior Structural Engineer", department: "Engineering", experience: "5-8 Years", location: "Kolkata HQ" },
    { title: "Interior Designer", department: "Design", experience: "3-5 Years", location: "Kolkata HQ" },
    { title: "Site Supervisor", department: "Construction", experience: "4-6 Years", location: "Various Sites" },
    { title: "Sales Executive (Real Estate)", department: "Sales", experience: "2-4 Years", location: "Kolkata HQ" },
  ]

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="bg-primary pt-24 pb-32 text-center relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Build Your Career With Us</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Join a team of passionate professionals shaping the future of real estate.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 -mt-16 relative z-20">
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">Great Culture</h3>
              <p className="text-muted-foreground text-sm">A collaborative environment where every idea is valued and innovation is encouraged.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">Career Growth</h3>
              <p className="text-muted-foreground text-sm">Clear career progression paths, regular training, and mentorship programs.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">Competitive Pay</h3>
              <p className="text-muted-foreground text-sm">Industry-leading compensation packages, bonuses, and comprehensive benefits.</p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-heading font-bold text-primary mb-8 border-b border-border pb-4">Open Positions</h2>
          
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <Card key={i} className="group hover:border-primary transition-colors cursor-pointer">
                <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="bg-muted px-2 py-1 rounded">{job.department}</span>
                      <span className="bg-muted px-2 py-1 rounded">{job.experience}</span>
                      <span className="bg-muted px-2 py-1 rounded">{job.location}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="group-hover:bg-primary group-hover:text-white shrink-0">
                    Apply Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 bg-muted p-8 rounded-xl text-center border border-border">
            <h3 className="text-xl font-heading font-bold mb-2">Don't see a fit?</h3>
            <p className="text-muted-foreground mb-6">Send us your resume anyway. We are always looking for great talent.</p>
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Submit General Application
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
