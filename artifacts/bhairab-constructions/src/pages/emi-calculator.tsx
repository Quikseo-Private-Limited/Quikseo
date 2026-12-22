import { useState, useMemo } from "react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Calculator, IndianRupee } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export default function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000)
  const [interestRate, setInterestRate] = useState(8.5)
  const [tenureYears, setTenureYears] = useState(20)

  const result = useMemo(() => {
    const P = loanAmount
    const R = interestRate / 12 / 100 // Monthly interest rate
    const N = tenureYears * 12 // Total number of months

    if (P <= 0 || R <= 0 || N <= 0) return { emi: 0, totalInterest: 0, totalPayment: 0 }

    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)
    const totalPayment = emi * N
    const totalInterest = totalPayment - P

    return {
      emi,
      totalInterest,
      totalPayment
    }
  }, [loanAmount, interestRate, tenureYears])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price)
  }

  const chartData = [
    { name: 'Principal Loan Amount', value: loanAmount, color: 'hsl(var(--primary))' },
    { name: 'Total Interest', value: result.totalInterest, color: 'hsl(var(--secondary))' },
  ]

  return (
    <div className="flex flex-col w-full pb-20 bg-muted/30 min-h-[calc(100vh-80px)]">
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold text-primary mb-4">Home Loan EMI Calculator</h1>
          <p className="text-muted-foreground">Calculate your monthly equated installment and plan your property purchase with ease.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Inputs Section */}
          <div className="lg:col-span-7">
            <Card className="border-none shadow-lg h-full">
              <CardContent className="p-8 space-y-10">
                
                {/* Loan Amount */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base text-muted-foreground">Home Loan Amount</Label>
                    <div className="flex items-center bg-muted px-3 py-2 rounded-md border border-border">
                      <IndianRupee className="w-4 h-4 text-primary mr-1" />
                      <input 
                        type="number" 
                        value={loanAmount} 
                        onChange={(e) => setLoanAmount(Number(e.target.value))} 
                        className="bg-transparent border-none outline-none w-28 text-right font-bold text-lg"
                      />
                    </div>
                  </div>
                  <Slider 
                    value={[loanAmount]} 
                    min={100000} 
                    max={20000000} 
                    step={100000} 
                    onValueChange={(val) => setLoanAmount(val[0])} 
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>1L</span>
                    <span>20Cr</span>
                  </div>
                </div>

                {/* Interest Rate */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base text-muted-foreground">Interest Rate</Label>
                    <div className="flex items-center bg-muted px-3 py-2 rounded-md border border-border">
                      <input 
                        type="number" 
                        step="0.1"
                        value={interestRate} 
                        onChange={(e) => setInterestRate(Number(e.target.value))} 
                        className="bg-transparent border-none outline-none w-16 text-right font-bold text-lg"
                      />
                      <span className="text-primary font-bold ml-1">%</span>
                    </div>
                  </div>
                  <Slider 
                    value={[interestRate]} 
                    min={5} 
                    max={15} 
                    step={0.1} 
                    onValueChange={(val) => setInterestRate(val[0])} 
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>5%</span>
                    <span>15%</span>
                  </div>
                </div>

                {/* Loan Tenure */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base text-muted-foreground">Loan Tenure</Label>
                    <div className="flex items-center bg-muted px-3 py-2 rounded-md border border-border">
                      <input 
                        type="number" 
                        value={tenureYears} 
                        onChange={(e) => setTenureYears(Number(e.target.value))} 
                        className="bg-transparent border-none outline-none w-16 text-right font-bold text-lg"
                      />
                      <span className="text-primary font-bold ml-2">Yr</span>
                    </div>
                  </div>
                  <Slider 
                    value={[tenureYears]} 
                    min={1} 
                    max={30} 
                    step={1} 
                    onValueChange={(val) => setTenureYears(val[0])} 
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>1 Yr</span>
                    <span>30 Yrs</span>
                  </div>
                </div>

              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-5">
            <Card className="border-primary shadow-xl bg-primary text-white h-full flex flex-col">
              <CardContent className="p-8 flex-1 flex flex-col">
                <div className="text-center mb-8 pb-8 border-b border-white/20">
                  <h3 className="text-white/70 font-semibold uppercase tracking-wider text-sm mb-2">Monthly Home Loan EMI</h3>
                  <div className="text-4xl md:text-5xl font-heading font-bold text-secondary">
                    {formatPrice(result.emi)}
                  </div>
                </div>

                <div className="space-y-4 mb-8 flex-1">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-white/70">Principal Amount</span>
                    <span className="font-bold text-lg">{formatPrice(loanAmount)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-white/70">Total Interest Amount</span>
                    <span className="font-bold text-lg">{formatPrice(result.totalInterest)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t border-white/20 pt-4">
                    <span className="text-white font-semibold">Total Payment <span className="text-white/50 text-xs block">(Principal + Interest)</span></span>
                    <span className="font-bold text-xl">{formatPrice(result.totalPayment)}</span>
                  </div>
                </div>

                {/* Donut Chart */}
                <div className="h-48 w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => formatPrice(value)}
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', color: 'hsl(var(--foreground))', border: 'none', borderRadius: '8px' }}
                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <Calculator className="w-8 h-8 text-secondary opacity-50" />
                  </div>
                </div>
                
                <div className="flex justify-center gap-6 mt-4 text-xs font-medium">
                  <div className="flex items-center">
                    <span className="w-3 h-3 rounded-full bg-primary mr-2 border border-white/20"></span>
                    Principal
                  </div>
                  <div className="flex items-center">
                    <span className="w-3 h-3 rounded-full bg-secondary mr-2"></span>
                    Interest
                  </div>
                </div>

              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
