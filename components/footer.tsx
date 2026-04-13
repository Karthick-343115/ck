import Link from "next/link"
import { Instagram, Facebook } from "lucide-react"

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#cakes", label: "Our Cakes" },
  { href: "#custom", label: "Custom Orders" },
  { href: "#about", label: "About Us" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="#home" className="font-serif text-2xl font-bold">
              Cakeron Makeron
            </Link>
            <p className="mt-4 text-primary-foreground/80 leading-relaxed">
              Crafting sweet moments since 2009. Premium artisan cakes made with love 
              and the finest ingredients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <p className="text-primary-foreground/80 mb-4">
              Stay updated with our latest creations and special offers.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            &copy; {new Date().getFullYear()} Cakeron Makeron. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
