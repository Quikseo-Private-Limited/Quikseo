import { useParams, Link } from "wouter"
// import { useGetBlog } from "@workspace/api-client-react"
import { blogs } from "@/api/blogs";

import { Calendar, User, ArrowLeft, Tag } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { format } from "date-fns"

import blog1 from "@assets/generated_images/blog-1.jpg"

export default function BlogDetail() {
  const params = useParams()
  const slug = params.slug || ""
  
  // const { data: blog, isLoading } = useGetBlog(slug)

  // if (isLoading) {
  //   return (
  //     <div className="container mx-auto px-4 py-20 max-w-4xl">
  //       <Skeleton className="h-10 w-3/4 mb-4" />
  //       <Skeleton className="h-4 w-1/3 mb-8" />
  //       <Skeleton className="h-[400px] w-full rounded-xl mb-8" />
  //       <Skeleton className="h-4 w-full mb-2" />
  //       <Skeleton className="h-4 w-full mb-2" />
  //       <Skeleton className="h-4 w-2/3" />
  //     </div>
  //   )
  // }

  const displayBlog = blogs.find((b) => b.slug === slug)

    if (!displayBlog) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold">Blog Not Found</h2>
      </div>
    )
  }     

  // const displayBlog = blog || {
  //   title: "Top 5 Interior Design Trends in 2024",
  //   content: `
  //     <p>The interior design landscape is constantly evolving, blending modern aesthetics with functional living. In 2024, we are seeing a massive shift towards sustainable materials, earthy tones, and smart home integrations.</p>
      
  //     <h3>1. Sustainable and Earth-Friendly Materials</h3>
  //     <p>Homeowners are increasingly opting for reclaimed wood, bamboo, and recycled glass. Not only do these materials reduce environmental impact, but they also bring a unique, natural warmth to the living space.</p>
      
  //     <h3>2. Biophilic Design</h3>
  //     <p>Connecting with nature is a priority. Expect to see more indoor plants, large windows maximizing natural light, and organic shapes replacing rigid geometric lines.</p>
      
  //     <h3>3. Warm Earth Tones</h3>
  //     <p>Cool grays and stark whites are making way for terracotta, rust, warm beige, and deep navy blues. These colors create a cozy, inviting atmosphere.</p>
      
  //     <h3>4. Smart Home Integration</h3>
  //     <p>Technology is becoming invisible. Smart lighting, automated curtains, and voice-controlled environments are being seamlessly integrated into the architectural design rather than added as an afterthought.</p>
      
  //     <h3>5. Multi-functional Spaces</h3>
  //     <p>With hybrid work cultures here to stay, rooms must serve multiple purposes. A guest room that doubles as an office, or a kitchen island that works as a dining and working space, is highly sought after.</p>
      
  //     <p>At Quikseo, our interior design team stays ahead of these trends to deliver homes that are not just beautiful, but future-ready.</p>
  //   `,
  //   author: "Arjun Mehta",
  //   category: "Interior Design",
  //   publishedAt: new Date().toISOString(),
  //   imageUrl: blog1,
  //   tags: ["Interior", "Trends", "Design", "Home Decor"]
  // }

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="container mx-auto px-4 lg:px-8 py-12 max-w-4xl">
        <Link href="/blogs" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blogs
        </Link>
        
        {displayBlog.category && (
          <div className="mb-4">
            <span className="bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider">
              {displayBlog.category}
            </span>
          </div>
        )}
        
        <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
          {displayBlog.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-10 pb-8 border-b border-border">
          <div className="flex items-center">
            <User className="w-4 h-4 mr-2" />
            <span className="font-medium text-foreground">{displayBlog.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            {format(new Date(displayBlog.publishedAt), "MMMM d, yyyy")}
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden mb-12 shadow-md">
          <img 
            src={displayBlog.imageUrl || blog1} 
            alt={displayBlog.title}
            className="w-full h-auto object-cover max-h-[500px]"
          />
        </div>

        <div 
          className="prose prose-lg max-w-none text-muted-foreground prose-headings:font-heading prose-headings:text-primary prose-a:text-secondary hover:prose-a:text-secondary/80"
          dangerouslySetInnerHTML={{ __html: displayBlog.content || "" }}
        />

        {displayBlog.tags && displayBlog.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border flex items-center gap-3">
            <Tag className="w-5 h-5 text-muted-foreground" />
            <div className="flex flex-wrap gap-2">
              {displayBlog.tags.map((tag, idx) => (
                <span key={idx} className="bg-muted text-muted-foreground px-3 py-1 rounded-md text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
