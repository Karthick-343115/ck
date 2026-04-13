"use client"

import Image from "next/image"
import { useInView } from "@/hooks/use-in-view"

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "5000+", label: "Happy Customers" },
  { value: "50+", label: "Cake Varieties" },
  { value: "100%", label: "Fresh Ingredients" },
]

export function AboutUs() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="about" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div 
            className={`relative transition-all duration-700 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/images/bakery-interior.jpg"
                alt="Our bakery interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 rounded-xl -z-10" />
          </div>

          {/* Content */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <span className="text-accent font-medium tracking-widest text-sm uppercase">
              Our Story
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              Passion in Every Bite
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At Cakeron Makeron, we believe that every celebration deserves a masterpiece. 
              Founded with a passion for baking and a commitment to excellence, our artisan 
              bakery has been creating unforgettable moments for over 15 years.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Our master bakers combine traditional techniques with modern creativity, using 
              only the finest ingredients sourced from local farmers. From classic chocolate 
              cakes to elaborate wedding creations, each piece is crafted with love and attention 
              to detail.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`text-center transition-all duration-500 ${
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="font-serif text-3xl font-bold text-accent">{stat.value}</div>
                  <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
