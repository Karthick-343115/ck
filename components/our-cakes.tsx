"use client";

import { CakeCard } from "./cake-card";
import { useInView } from "@/hooks/use-in-view";

const cakes = [
  {
    name: "Chocolate Dream",
    price: "₹450",
    image: "/images/chocolate-cake.jpg",
    description: "Rich dark chocolate layers with velvety ganache frosting",
  },
  {
    name: "Vanilla Bliss",
    price: "₹400",
    image: "/images/vanilla-cake.jpg",
    description: "Light vanilla sponge with fresh berries and buttercream",
  },
  {
    name: "Red Velvet",
    price: "₹480",
    image: "/images/red-velvet-cake.jpg",
    description: "Classic red velvet with cream cheese frosting",
  },
  {
    name: "Birthday Special",
    price: "₹550",
    image: "/images/birthday-cake.jpg",
    description: "Colorful celebration cake with rainbow sprinkles",
  },
  {
    name: "New York Cheesecake",
    price: "₹42",
    image: "/images/cheesecake.jpg",
    description: "Creamy cheesecake with berry compote topping",
  },
  {
    name: "Wedding Elegance",
    price: "₹150",
    image: "/images/custom-cake-1.jpg",
    description: "Elegant three-tier cake with floral decorations",
  },
];

export function OurCakes() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="cakes" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-accent font-medium tracking-widest text-sm uppercase">
            Our Collection
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Signature Cakes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Each cake is handcrafted with premium ingredients and decorated with
            love. Discover our most beloved creations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cakes.map((cake, index) => (
            <div
              key={cake.name}
              className={`transition-all duration-700 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CakeCard {...cake} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
