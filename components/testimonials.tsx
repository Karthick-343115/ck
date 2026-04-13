"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useInView } from "@/hooks/use-in-view"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Wedding Client",
    content: "Our wedding cake was absolutely stunning! Not only did it look like a work of art, but it tasted incredible. Every guest was raving about it.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Birthday Celebration",
    content: "I ordered a custom birthday cake for my daughter and it exceeded all expectations. The attention to detail was remarkable. Highly recommend!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Corporate Event",
    content: "Cakeron Makeron catered our company event and the desserts were phenomenal. Professional service and amazing quality. Will definitely order again.",
    rating: 5,
  },
  {
    name: "David Thompson",
    role: "Anniversary Order",
    content: "The red velvet cake we ordered for our anniversary was perfection. Moist, flavorful, and beautifully decorated. A true artisan bakery!",
    rating: 5,
  },
]

export function Testimonials() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div 
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-accent font-medium tracking-widest text-sm uppercase">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Don&apos;t just take our word for it. Here&apos;s what our happy customers have to say 
            about their experience with Cakeron Makeron.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name}
              className={`bg-card border-0 shadow-md hover:shadow-lg transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 md:p-8">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/90 text-lg leading-relaxed mb-6">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-serif text-lg font-bold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
