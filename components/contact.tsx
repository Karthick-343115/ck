"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useInView } from "@/hooks/use-in-view"
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    content: "123 Bakery Lane, Sweet District, NY 10001",
  },
  {
    icon: Phone,
    title: "Call Us",
    content: "+1 (555) 123-4567",
  },
  {
    icon: Clock,
    title: "Opening Hours",
    content: "Mon - Sat: 8AM - 8PM | Sun: 9AM - 6PM",
  },
]

export function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div 
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-accent font-medium tracking-widest text-sm uppercase">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Contact Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Have questions or want to place an order? We&apos;d love to hear from you. 
            Visit our bakery or reach out through any of the channels below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <div 
            className={`transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="rounded-xl overflow-hidden shadow-lg h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343015!2d-74.00425878428702!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1625000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our location"
              />
            </div>
          </div>

          {/* Contact Info */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <div 
                  key={info.title} 
                  className={`flex items-start gap-4 transition-all duration-500 ${
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                    <p className="text-muted-foreground">{info.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Button */}
            <Button
              asChild
              size="lg"
              className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white font-medium"
            >
              <Link
                href="https://wa.me/15551234567?text=Hello%20Cakeron%20Makeron!%20I%20would%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Order via WhatsApp
              </Link>
            </Button>

            {/* Social proof */}
            <p className="text-muted-foreground text-sm text-center mt-4">
              Average response time: Under 30 minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
