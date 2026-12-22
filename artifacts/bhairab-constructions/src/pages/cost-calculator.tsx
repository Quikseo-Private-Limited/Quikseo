import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calculator, Hammer, Brush, IndianRupee } from "lucide-react"

export default function CostCalculator() {
  const [area, setArea] = useState<string>("1000")
  const [quality, setQuality] = useState<string>("standard")
  const [result, setResult] = useState<{total: number, material: number, labor: number} | null>(null)

  const rates: Record<string, number> = {
    basic: 1400,
    standard: 1800,
    premium: 2200,
    luxury: 2800
  }

  const calculate = () => {
    const sqft = Number(area)
    const rate = rates[quality]
    
    if (sqft > 0) {
      const total = sqft * rate
      // Rough industry breakdown: 65% material, 25% labor, 10% other/profit
      const material = total * 0.65
      const labor = total * 0.25
      setResult({ total, material, labor })
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumSignificantDigits: 3
    }).format(price)
  }

  return (
    <div className="flex flex-col w-full pb-20 bg-muted/30 min-h-[calc(100vh-80px)]">
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold text-primary mb-4">Construction Cost Calculator</h1>
          <p className="text-muted-foreground">Get a rough estimate of your construction cost based on current market rates in Bengal.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label>Total Built-up Area (sq. ft.)</Label>
                <Input 
                  type="number" 
                  value={area} 
                  onChange={(e) => setArea(e.target.value)} 
                  className="h-12 text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label>Construction Quality</Label>
                <Select value={quality} onValueChange={setQuality}>
                  <SelectTrigger className="h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic (₹1,400/sq.ft)</SelectItem>
                    <SelectItem value="standard">Standard (₹1,800/sq.ft)</SelectItem>
                    <SelectItem value="premium">Premium (₹2,200/sq.ft)</SelectItem>
                    <SelectItem value="luxury">Luxury (₹2,800+/sq.ft)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={calculate} className="w-full h-14 text-lg mt-4" size="lg">
                <Calculator className="w-5 h-5 mr-2" /> Calculate Cost
              </Button>
            </CardContent>
          </Card>

          {result ? (
            <Card className="border-primary shadow-xl bg-primary text-white overflow-hidden">
              <CardContent className="p-8">
                <h3 className="text-secondary font-bold uppercase tracking-wider text-sm mb-2">Estimated Total Cost</h3>
                <div className="text-4xl md:text-5xl font-heading font-bold mb-8">
                  {formatPrice(result.total)}
                </div>

                <div className="space-y-6">
                  <div className="bg-white/10 rounded-lg p-4 flex items-center justify-between backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                        <Hammer className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <div className="text-sm text-white/70">Material Cost (~65%)</div>
                        <div className="font-bold text-lg">{formatPrice(result.material)}</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4 flex items-center justify-between backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                        <Brush className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <div className="text-sm text-white/70">Labor Cost (~25%)</div>
                        <div className="font-bold text-lg">{formatPrice(result.labor)}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-white/50 mt-8 text-center">
                  *This is a rough estimate. Actual costs may vary based on design complexity, location, and material price fluctuations.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center text-muted-foreground p-12 text-center">
              <Calculator className="w-16 h-16 mb-4 opacity-20" />
              <p>Enter your details and click calculate to see the cost breakdown here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
