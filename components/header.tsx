"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl tracking-wider font-semibold text-foreground">
            MAISON
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              ABOUT
            </Link>
            <Link href="#philosophy" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              PHILOSOPHY
            </Link>
            <Link href="#collection" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              COLLECTION
            </Link>
            <Link href="#contact" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              CONTACT
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <Button className="hidden md:flex bg-primary text-primary-foreground hover:bg-primary/90">
              SHOP NOW
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4 flex flex-col gap-4">
            <Link href="#about" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              ABOUT
            </Link>
            <Link href="#philosophy" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              PHILOSOPHY
            </Link>
            <Link href="#collection" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              COLLECTION
            </Link>
            <Link href="#contact" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              CONTACT
            </Link>
            <Button className="mt-2 bg-primary text-primary-foreground">
              SHOP NOW
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
