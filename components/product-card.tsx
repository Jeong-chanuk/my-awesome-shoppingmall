'use client'

import Link from 'next/link'
import { ShoppingCart, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Product } from '@/lib/products'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  return (
    <div className="group cursor-pointer h-full flex flex-col">
      {/* Product Image */}
      <div
        className="aspect-[3/4] bg-secondary rounded-sm overflow-hidden relative mb-4"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="w-full h-full bg-gradient-to-br from-muted via-secondary to-muted/50 flex items-center justify-center">
          <span className="font-serif text-6xl text-muted-foreground/20">{product.id[3]}</span>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />

        {/* Action Buttons */}
        {isHovering && (
          <div className="absolute bottom-4 left-0 right-0 flex gap-3 px-4 animate-in fade-in duration-200">
            <Button
              size="sm"
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 text-xs"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              보기
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-foreground/20 hover:bg-foreground/5"
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart
                className={`h-4 w-4 ${isFavorite ? 'fill-accent text-accent' : ''}`}
              />
            </Button>
          </div>
        )}

        {/* Favorite Button - Always Visible on Mobile */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 md:opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              isFavorite
                ? 'fill-accent text-accent'
                : 'text-foreground/40 hover:text-foreground'
            }`}
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        <span className="text-xs text-accent tracking-widest uppercase font-medium">
          {product.category}
        </span>
        <Link href={`/product/${product.id}`}>
          <h3 className="mt-2 font-serif text-sm text-foreground group-hover:text-accent transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Colors Preview */}
        <div className="mt-3 flex gap-2 flex-wrap">
          {product.colors.map((color, idx) => (
            <div
              key={idx}
              className="w-5 h-5 rounded-full border border-foreground/20 hover:border-foreground/40 transition-colors cursor-pointer"
              title={color}
              style={{
                backgroundColor: getColorValue(color)
              }}
            />
          ))}
        </div>

        {/* Price */}
        <div className="mt-4 pt-4 border-t border-border">
          <span className="text-base font-semibold text-foreground">
            ₩ {product.price.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  )
}

function getColorValue(colorName: string): string {
  const colorMap: Record<string, string> = {
    '흰색': '#ffffff',
    '검은색': '#000000',
    '회색': '#808080',
    '라이트 그레이': '#d3d3d3',
    '네이비': '#000080',
    '라이트 블루': '#add8e6',
    '베이지': '#f5f5dc',
    '크림': '#fffdd0',
    '연분홍': '#ffb6c1',
    '라이트 데님': '#6495ed',
    '다크 데님': '#1a3a52',
    '카라멜': '#a0522d',
    '버건디': '#800020',
    '옅은 핑크': '#ffc0cb',
    '갈색': '#a52a2a',
    '카키': '#f0e68c',
    '캐멀': '#c19a6b',
    '차콜': '#36454f',
    '버터': '#f8e6b3',
    '패턴': '#c0c0c0',
    '멀티': '#ff6b6b'
  }
  return colorMap[colorName] || '#d3d3d3'
}
