"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tight text-foreground text-balance">
            Timeless elegance
            <br />
            <span className="italic">meets modern style</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            MAISON은 시대를 초월한 우아함과 현대적 감각이 어우러진
            프리미엄 패션 브랜드입니다. 당신만의 스타일을 완성하세요.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base tracking-wide"
            >
              DISCOVER COLLECTION
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-foreground/20 hover:bg-foreground/5 px-8 py-6 text-base tracking-wide"
            >
              OUR STORY
            </Button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="mt-20 flex justify-center gap-8 text-center">
          <div className="flex flex-col items-center">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Learn our</span>
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Untold Story</span>
            <button className="mt-3 w-10 h-10 rounded-full border border-accent flex items-center justify-center text-accent hover:bg-accent hover:text-accent-foreground transition-colors">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="hidden md:block w-px bg-border h-24" />
          <div className="flex flex-col items-center">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Purchase our</span>
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Stellar Products</span>
            <button className="mt-3 w-10 h-10 rounded-full border border-accent flex items-center justify-center text-accent hover:bg-accent hover:text-accent-foreground transition-colors">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
