import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ZoomIn } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import g1 from "@assets/generated_images/project-1.jpg"
import g2 from "@assets/generated_images/property-1.jpg"
import g3 from "@assets/generated_images/service-residential.jpg"
import g4 from "@assets/generated_images/service-commercial.jpg"
import g5 from "@assets/generated_images/service-interior.jpg"
import g6 from "@assets/generated_images/hero-villa.jpg"

const galleryItems = [
  { id: 1, src: g1, category: "Residential", title: "Luxury Villa Exterior" },
  { id: 2, src: g3, category: "Interior", title: "Modern Living Room" },
  { id: 3, src: g4, category: "Commercial", title: "Glass Office Building" },
  { id: 4, src: g5, category: "Interior", title: "Elegant Bedroom" },
  { id: 5, src: g2, category: "Residential", title: "Mansion with Pool" },
  { id: 6, src: g6, category: "Drone", title: "Aerial View of Estate" },
]

export default function Gallery() {
  const [filter, setFilter] = useState("All")
  const [selectedImage, setSelectedImage] = useState<{src: string, title: string} | null>(null)

  const filteredItems = filter === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter)

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="bg-primary pt-24 pb-20 text-center relative">
        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Project Gallery</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">A visual journey through our finest creations.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-12">
        <Tabs defaultValue="All" value={filter} onValueChange={setFilter} className="w-full mb-12">
          <div className="flex justify-center overflow-x-auto pb-4">
            <TabsList className="bg-muted p-1">
              <TabsTrigger value="All" className="px-6">All</TabsTrigger>
              <TabsTrigger value="Residential" className="px-6">Residential</TabsTrigger>
              <TabsTrigger value="Commercial" className="px-6">Commercial</TabsTrigger>
              <TabsTrigger value="Interior" className="px-6">Interior</TabsTrigger>
              <TabsTrigger value="Drone" className="px-6">Drone</TabsTrigger>
            </TabsList>
          </div>
        </Tabs>

        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="break-inside-avoid"
              >
                <div 
                  className="relative rounded-xl overflow-hidden group cursor-pointer border border-border/50 shadow-sm"
                  onClick={() => setSelectedImage({ src: item.src, title: item.title })}
                >
                  <img 
                    src={item.src} 
                    alt={item.title} 
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300" />
                    <h3 className="text-white font-heading font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {item.title}
                    </h3>
                    <span className="text-secondary text-sm font-semibold uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100 mt-2">
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title} 
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg text-center">
                <h3 className="text-white font-heading font-bold text-2xl drop-shadow-md">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
