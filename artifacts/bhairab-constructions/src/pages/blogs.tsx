import { useState } from "react"
// import { useListBlogs } from "@workspace/api-client-react"
import { blogs } from "@/api/blogs";
import { Link } from "wouter"
import { Calendar, User, ArrowRight, Search } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
// import { Skeleton } from "@/components/ui/skeleton"
import { Input } from "@/components/ui/input"
import { format } from "date-fns"

import blog1 from "@assets/generated_images/blog-1.jpg"

export default function Blogs() {
  const [search, setSearch] = useState("")
  
  // const queryParams = search ? { search } : {}
  // const { data: blogs, isLoading } = useListBlogs(queryParams)

  // const defaultBlogs = [
  //   { id: 1, title: "Top 5 Interior Design Trends in 2024", slug: "interior-trends-2024", excerpt: "Discover the latest materials, colors, and layouts that are dominating modern Indian homes this year.", author: "Arjun Mehta", category: "Interior Design", publishedAt: new Date().toISOString(), imageUrl: blog1 },
  //   { id: 2, title: "Why Vastu is Important for Your New Home", slug: "vastu-importance", excerpt: "A comprehensive guide on integrating traditional Vastu principles with modern architectural design.", author: "Priya Sharma", category: "Architecture", publishedAt: new Date(Date.now() - 864000000).toISOString(), imageUrl: blog1 },
  //   { id: 3, title: "Cost of Building a House in Kolkata", slug: "construction-cost-kolkata", excerpt: "Breakdown of material, labor, and compliance costs for building a residential property in Bengal.", author: "Bhairab Team", category: "Construction", publishedAt: new Date(Date.now() - 1728000000).toISOString(), imageUrl: blog1 },
  // ]

  // const displayBlogs = blogs?.length ? blogs : defaultBlogs
  const displayBlogs = blogs.filter((post) =>
  post.title.toLowerCase().includes(search.toLowerCase()) ||
  post.category.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="bg-primary pt-24 pb-20 text-center relative">
        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Insights & Updates</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Read the latest news, tips, and trends in real estate and construction.</p>
        </div>
      </div>


      <div className="container mx-auto px-4 lg:px-8 mt-12">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <div className="grid gap-8">
              {/* {isLoading ? (
                Array(3).fill(0).map((_, i) => (
                  <Card key={i} className="overflow-hidden border-none shadow-sm">
                    <div className="flex flex-col sm:flex-row">
                      <Skeleton className="h-48 sm:w-1/3 rounded-none" />
                      <CardContent className="p-6 sm:w-2/3">
                        <Skeleton className="h-6 w-3/4 mb-3" />
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-2/3" />
                      </CardContent>
                    </div>
                  </Card>
                ))
              ) : ( */}
              {
                displayBlogs.map((post) => (
                  <Card key={post.id} className="overflow-hidden border-border shadow-sm hover:shadow-md transition-all group">
                    <div className="flex flex-col sm:flex-row h-full">
                      <div className="sm:w-2/5 relative overflow-hidden">
                        <img 
                          src={post.imageUrl || blog1} 
                          alt={post.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 min-h-[240px]"
                        />
                        {post.category && (
                          <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                            {post.category}
                          </div>
                        )}
                      </div>
                      <CardContent className="p-6 sm:w-3/5 flex flex-col justify-center">
                        <h3 className="text-2xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                          <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p className="text-muted-foreground mb-6 line-clamp-2">{post.excerpt}</p>
                        
                        <div className="mt-auto flex items-center justify-between text-sm">
                          <div className="flex items-center gap-4 text-muted-foreground">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1.5" />
                              {format(new Date(post.publishedAt), "MMM d, yyyy")}
                            </div>
                            <div className="flex items-center">
                              <User className="w-4 h-4 mr-1.5" />
                              {post.author}
                            </div>
                          </div>
                          <Link href={`/blogs/${post.slug}`} className="text-primary font-semibold flex items-center group-hover:text-secondary transition-colors">
                            Read <ArrowRight className="w-4 h-4 ml-1" />
                          </Link>
                        </div>
                      </CardContent>
                    </div>
                  </Card>


                ))
              }
              {/* // )} */}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-8">
            <div className="bg-muted p-6 rounded-xl border border-border">
              <h3 className="font-heading font-bold text-lg mb-4">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search articles..." 
                  className="pl-9 h-12 bg-white"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="bg-muted p-6 rounded-xl border border-border">
              <h3 className="font-heading font-bold text-lg mb-4">Categories</h3>
              <ul className="space-y-3">
                {["Construction", "Architecture", "Interior Design", "Real Estate Market", "Home Maintenance"].map((cat, idx) => (
                  <li key={idx}>
                    <button onClick={() => setSearch(cat)} className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-between w-full">
                      <span>{cat}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
