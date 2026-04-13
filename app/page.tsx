import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { OurCakes } from "@/components/our-cakes"
import { CustomCakes } from "@/components/custom-cakes"
import { AboutUs } from "@/components/about-us"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <OurCakes />
      <CustomCakes />
      <AboutUs />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
