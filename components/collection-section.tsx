"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getCollectionSlug } from "@/lib/products"

export function CollectionSection() {
  const collections = [
    {
      title: "Spring/Summer 2026",
      category: "NEW COLLECTION",
      description: "봄의 생동감과 여름의 자유로움을 담은 새로운 컬렉션"
    },
    {
      title: "Essentials",
      category: "TIMELESS",
      description: "시간이 지나도 변치 않는 클래식 아이템들"
    },
    {
      title: "Limited Edition",
      category: "EXCLUSIVE",
      description: "한정판으로 만나는 특별한 디자인"
    }
  ]

  return (
    <section id="collection" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-sm text-accent tracking-widest uppercase font-medium">Our Collection</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight text-foreground">
              당신만의 스타일을
              <br />
              <span className="italic">발견하세요</span>
            </h2>
          </div>
          <Link href={`/collection?collection=${getCollectionSlug(collections[0].title)}`}>
            <Button 
              variant="outline" 
              className="border-foreground/20 hover:bg-foreground/5 self-start md:self-auto"
            >
              VIEW ALL COLLECTIONS
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {collections.map((collection, index) => {
            const slug = getCollectionSlug(collection.title)
            return (
              <Link key={index} href={`/collection?collection=${slug}`}>
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] bg-secondary rounded-sm overflow-hidden relative">
                    <div className="w-full h-full bg-gradient-to-br from-muted via-secondary to-muted/50 flex items-center justify-center">
                      <span className="font-serif text-8xl text-muted-foreground/20">{index + 1}</span>
                    </div>
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
                  </div>
                  <div className="mt-4">
                    <span className="text-xs text-accent tracking-widest">{collection.category}</span>
                    <h3 className="mt-2 font-serif text-xl text-foreground group-hover:text-accent transition-colors">
                      {collection.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {collection.description}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
