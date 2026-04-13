"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useInView } from "@/hooks/use-in-view"

const cakeTypes = [
  "Wedding Cake",
  "Birthday Cake",
  "Anniversary Cake",
  "Baby Shower Cake",
  "Corporate Event",
  "Custom Design",
]

export function CustomCakes() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    cakeType: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", phone: "", cakeType: "", message: "" })
    }, 3000)
  }

  return (
    <section id="custom" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div 
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-accent font-medium tracking-widest text-sm uppercase">
            Made Just For You
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Custom Orders
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Have a special occasion? Let us create the perfect cake for your celebration. 
            Fill out the form below and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Sample Images */}
          <div 
            className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/custom-cake-1.jpg"
                alt="Custom wedding cake"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-lg mt-8">
              <Image
                src="/images/custom-cake-2.jpg"
                alt="Custom modern cake"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Order Form */}
          <div 
            className={`bg-card p-8 rounded-xl shadow-lg transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                <p className="text-muted-foreground">We&apos;ll contact you soon to discuss your order.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-foreground font-medium">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="mt-2 bg-background border-border"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-foreground font-medium">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="mt-2 bg-background border-border"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <Label htmlFor="cakeType" className="text-foreground font-medium">
                    Cake Type
                  </Label>
                  <select
                    id="cakeType"
                    value={formData.cakeType}
                    onChange={(e) => setFormData({ ...formData, cakeType: e.target.value })}
                    required
                    className="mt-2 w-full h-10 px-3 rounded-md border border-border bg-background text-foreground"
                  >
                    <option value="">Select a cake type</option>
                    {cakeTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="message" className="text-foreground font-medium">
                    Special Requests
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-2 bg-background border-border min-h-[100px]"
                    placeholder="Tell us about your vision..."
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Submit Order Request
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
