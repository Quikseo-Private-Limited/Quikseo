import { useParams, Link } from "wouter"
import { useGetProject } from "@workspace/api-client-react"
import { projects } from "@/api/projects";

import { MapPin, Calendar, Ruler, IndianRupee, ArrowLeft, CheckCircle2 } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"

import p1 from "@assets/generated_images/project-1.jpg"

export default function ProjectDetail() {
  const params = useParams()
  const id = Number(params.id)
  
  const { data: project, isLoading } = useGetProject(id)
  // console.log(project);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20">
        <Skeleton className="h-[500px] w-full rounded-xl mb-8" />
        <Skeleton className="h-10 w-1/2 mb-4" />
        <Skeleton className="h-6 w-1/4" />
      </div>
    )
  }

  const displayProject =
  project?.title
    ? project
    : projects.find((p) => p.id === id);

    if (!displayProject) {
  return (
    <div className="container mx-auto py-20 text-center">
      Project not found.
    </div>
  );
}

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Image */}
      <div className="w-full h-[40vh] md:h-[60vh] relative">
        <img 
          src={displayProject.imageUrl || p1} 
          alt={displayProject.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
          <div className="container mx-auto">
            <Link href="/projects" className="inline-flex items-center text-sm font-medium text-white/70 hover:text-white mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
            </Link>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {displayProject.category}
              </span>
              <span className="bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {displayProject.status}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-2 shadow-sm">
              {displayProject.title}
            </h1>
            <div className="flex items-center text-white/90 text-lg">
              <MapPin className="w-5 h-5 mr-2" />
              {displayProject.location}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <h2 className="text-3xl font-heading font-bold text-primary mb-6">Project Overview</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground mb-12">
              <p>{displayProject.description}</p>
            </div>

            <h3 className="text-2xl font-heading font-bold text-primary mb-6">Key Features</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {["Premium Italian Marble", "Smart Home Automation", "Landscaped Garden", "Modular Kitchen", "Vaastu Compliant", "24/7 Security System"].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                  <span className="font-medium text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="lg:w-1/3">
            <div className="bg-muted rounded-xl p-8 border border-border sticky top-24">
              <h3 className="text-xl font-heading font-bold text-primary mb-6">Project Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Ruler className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground font-medium">Total Area</div>
                    <div className="font-bold text-foreground">{displayProject.area || "N/A"}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <IndianRupee className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground font-medium">Budget</div>
                    <div className="font-bold text-foreground">{displayProject.budget || "Confidential"}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground font-medium">Completion</div>
                    <div className="font-bold text-foreground">{displayProject.completionDate || "N/A"}</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <Button asChild className="w-full h-12 text-base">
                  <Link href="/get-quote">Start Similar Project</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
