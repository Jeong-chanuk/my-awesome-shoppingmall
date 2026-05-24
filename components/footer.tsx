import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-2xl tracking-wider font-semibold">
              MAISON
            </Link>
            <p className="mt-4 text-primary-foreground/70 text-sm leading-relaxed">
              시대를 초월한 우아함과
              현대적 감각의 조화
            </p>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase font-medium">Navigation</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#about" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#philosophy" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Philosophy
                </Link>
              </li>
              <li>
                <Link href="#collection" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Collection
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase font-medium">Support</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase font-medium">Legal</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/70">
            © 2025 MAISON. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              Instagram
            </Link>
            <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              Facebook
            </Link>
            <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              Pinterest
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
