import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-light">Lumière</h3>
            <p className="text-sm text-background/70 leading-relaxed">
              Crafting timeless elegance through exceptional jewelry design since 2010.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-medium mb-4 uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/collections/necklaces"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  Necklaces
                </Link>
              </li>
              <li>
                <Link href="/collections/rings" className="text-background/70 hover:text-background transition-colors">
                  Rings
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/earrings"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  Earrings
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/bracelets"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  Bracelets
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-medium mb-4 uppercase tracking-wider text-sm">About</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/story" className="text-background/70 hover:text-background transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/craftsmanship" className="text-background/70 hover:text-background transition-colors">
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="text-background/70 hover:text-background transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/70 hover:text-background transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium mb-4 uppercase tracking-wider text-sm">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shipping" className="text-background/70 hover:text-background transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link href="/care" className="text-background/70 hover:text-background transition-colors">
                  Jewelry Care
                </Link>
              </li>
              <li>
                <Link href="/sizing" className="text-background/70 hover:text-background transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-background/70 hover:text-background transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/70">
          <p>© 2025 Lumière. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-background transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-background transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
