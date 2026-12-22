import { useState } from "react";
// import { useListProjects } from "@workspace/api-client-react"
import { projects } from "@/api/projects";

import { Link } from "wouter";
import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
// import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import p1 from "@assets/generated_images/project-1.jpg";
// import p2 from "@assets/generated_images/property-1.jpg";

export default function Projects() {
  const [category, setCategory] = useState<string>("all");

  const queryParams = category === "all" ? {} : { category }
  // const { data: projects, isLoading } = useListProjects(queryParams)

  // Fallback data if API returns empty
  // const defaultProjects = [
  //   { id: 1, title: "The Imperial Villa", category: "Villa", location: "Salt Lake, Kolkata", imageUrl: p1, status: "Completed" },
  //   { id: 2, title: "Nexus Commercial Tower", category: "Commercial", location: "New Town", imageUrl: p2, status: "Ongoing" },
  //   { id: 3, title: "Royal Orchid Residency", category: "Apartment", location: "Bypass", imageUrl: p1, status: "Completed" },
  // ]

  // const displayProjects = projects?.length ? projects : defaultProjects
  const displayProjects =
    category === "all"
      ? projects
      : projects.filter((s) => s.category === category);

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="bg-primary pt-24 pb-20 text-center relative">
        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Our Projects
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Discover our portfolio of premium real estate excellence.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-12">
        <Tabs
          defaultValue="all"
          value={category}
          onValueChange={setCategory}
          className="w-full mb-12"
        >
          <div className="flex justify-center overflow-x-auto pb-4">
            <TabsList className="bg-muted p-1">
              <TabsTrigger value="all" className="px-6">
                All
              </TabsTrigger>
              <TabsTrigger value="Residential" className="px-6">
                Residential
              </TabsTrigger>
              <TabsTrigger value="Commercial" className="px-6">
                Commercial
              </TabsTrigger>
              <TabsTrigger value="Villa" className="px-6">
                Villa
              </TabsTrigger>
              <TabsTrigger value="Interior" className="px-6">
                Interior
              </TabsTrigger>
            </TabsList>
          </div>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <Card key={i} className="overflow-hidden border-none shadow-sm">
                <Skeleton className="h-64 w-full rounded-none" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))
           ) : (
            displayProjects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <Card className="overflow-hidden border-border shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer h-full">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={project.imageUrl || p1} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary">
                      {project.status}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="text-secondary text-xs font-bold uppercase tracking-wider mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4 mr-1 shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          )} */}
          {displayProjects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card className="overflow-hidden border-border shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer h-full">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.imageUrl || p1}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary">
                    {project.status}
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="text-secondary text-xs font-bold uppercase tracking-wider mb-2">
                    {project.category}
                  </div>

                  <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex items-center text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4 mr-1 shrink-0" />
                    <span className="truncate">{project.location}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
