import { useState } from "react"
// import { useListProperties } from "@workspace/api-client-react"
import { property } from "@/api/properties"

import { Link } from "wouter"
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
// import { Skeleton } from "@/components/ui/skeleton"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

import prop1 from "@assets/generated_images/property-1.jpg"

export default function Properties() {
  const [type, setType] = useState<string>("all")
  
  const queryParams = type === "all" ? {} : { type }
  // const { data: properties, isLoading } = useListProperties(queryParams)

  // const defaultProps = [
  //   { id: 1, title: "Lakeview Luxury Villa", type: "Villa", location: "Salt Lake", price: 45000000, bedrooms: 4, bathrooms: 5, area: 3500, imageUrl: prop1, status: "For Sale" },
  //   { id: 2, title: "Skyline Penthouse", type: "Apartment", location: "EM Bypass", price: 28000000, bedrooms: 3, bathrooms: 3, area: 2100, imageUrl: prop1, status: "For Sale" },
  //   { id: 3, title: "Premium Commercial Plot", type: "Plot", location: "New Town", price: 15000000, area: 4000, imageUrl: prop1, status: "For Sale" },
  // ]

  // const displayProperties = properties?.length ? properties : defaultProps

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumSignificantDigits: 3
    }).format(price)
  }

  const displayProperties =
  type === "all"
    ? property
    : property.filter(
        (property) => property.type === type
      );

  return (
    <div className="flex flex-col w-full pb-20">
      <div className="bg-primary pt-24 pb-20 text-center relative">
        <div className="container relative z-10 mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Properties For Sale</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Find your dream home or next investment.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12 border border-border">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input placeholder="Location or Keyword" className="h-12" />
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Villa">Villa</SelectItem>
                <SelectItem value="Apartment">Apartment</SelectItem>
                <SelectItem value="Plot">Plot</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Budget</SelectItem>
                <SelectItem value="1cr-2cr">₹ 1Cr - 2Cr</SelectItem>
                <SelectItem value="2cr-5cr">₹ 2Cr - 5Cr</SelectItem>
                <SelectItem value="5cr+">Above ₹ 5Cr</SelectItem>
              </SelectContent>
            </Select>
            <Button className="h-12 w-full text-base">Search Properties</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <Card key={i} className="overflow-hidden border-none shadow-sm">
                <Skeleton className="h-64 w-full rounded-none" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-10 w-1/3" />
                </CardContent>
              </Card>
            ))
           ) : ( */}
            {
            displayProperties.map((property) => (
              <Link key={property.id} href={`/properties/${property.id}`}>
                <Card className="overflow-hidden border-border shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={property.imageUrl || prop1} 
                      alt={property.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-sm">
                      {property.status}
                    </div>
                    <div className="absolute bottom-4 left-4 bg-primary text-white px-4 py-2 rounded-lg font-heading font-bold shadow-md">
                      {formatPrice(property.price)}
                    </div>
                  </div>
                  <CardContent className="p-6 flex flex-col flex-1">
                    <div className="text-secondary text-xs font-bold uppercase tracking-wider mb-2">
                      {property.type}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-muted-foreground text-sm mb-6">
                      <MapPin className="w-4 h-4 mr-1 shrink-0" />
                      <span className="truncate">{property.location}</span>
                    </div>
                    
                    <div className="mt-auto pt-4 border-t border-border flex items-center justify-between text-muted-foreground text-sm">
                      {property.bedrooms && (
                        <div className="flex items-center" title="Bedrooms">
                          <BedDouble className="w-4 h-4 mr-2" />
                          <span>{property.bedrooms}</span>
                        </div>
                      )}
                      {property.bathrooms && (
                        <div className="flex items-center" title="Bathrooms">
                          <Bath className="w-4 h-4 mr-2" />
                          <span>{property.bathrooms}</span>
                        </div>
                      )}
                      {property.area && (
                        <div className="flex items-center" title="Area">
                          <Maximize className="w-4 h-4 mr-2" />
                          <span>{property.area} sq ft</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          }

            {/* ))
          )} */}
          
        </div>
      </div>
    </div>
  )
}
