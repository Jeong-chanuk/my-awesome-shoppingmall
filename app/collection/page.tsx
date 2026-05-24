'use client'

import { useState, useMemo, Suspense } from 'react'
import Link from 'next/link'
import { Search, ChevronLeft, Filter, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { products, getTitleFromSlug, getCollectionDescription } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { useSearchParams } from 'next/navigation'

const CATEGORIES = [
  '셔츠',
  '바지',
  '드레스',
  '재킷',
  '코트',
  '니트',
  '스커트',
  '티셔츠',
  '액세서리',
  '가방'
]

function CollectionPageContent() {
  const searchParams = useSearchParams()
  const slug = searchParams.get('collection') || 'spring-summer-2026'

  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000])
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set())
  const [showFilters, setShowFilters] = useState(false)

  const collectionProducts = products[slug as keyof typeof products] || []
  const collectionTitle = getTitleFromSlug(slug)
  const collectionDescription = getCollectionDescription(slug)

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    return collectionProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesCategory =
        selectedCategories.size === 0 || selectedCategories.has(product.category)

      return matchesSearch && matchesPrice && matchesCategory
    })
  }, [collectionProducts, searchTerm, priceRange, selectedCategories])

  const maxPrice = Math.max(...collectionProducts.map((p) => p.price), 500000)
  const minPrice = Math.min(...collectionProducts.map((p) => p.price), 0)

  const handleCategoryToggle = (category: string) => {
    const newCategories = new Set(selectedCategories)
    if (newCategories.has(category)) {
      newCategories.delete(category)
    } else {
      newCategories.add(category)
    }
    setSelectedCategories(newCategories)
  }

  const handleResetFilters = () => {
    setSearchTerm('')
    setPriceRange([minPrice, maxPrice])
    setSelectedCategories(new Set())
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              돌아가기
            </Link>
            <h1 className="font-serif text-xl text-foreground">{collectionTitle}</h1>
            <div className="w-16" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Collection Info */}
        <div className="mb-12">
          <span className="text-xs text-accent tracking-widest uppercase font-medium">
            Collection
          </span>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl text-foreground">
            {collectionTitle}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">{collectionDescription}</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <Input
              type="text"
              placeholder="상품명으로 검색"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-card border-border focus-visible:ring-accent"
            />
          </div>

          {/* Filter Toggle for Mobile */}
          <div className="md:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="w-full border-foreground/20"
            >
              <Filter className="h-4 w-4 mr-2" />
              필터 {showFilters ? '숨기기' : '보기'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div
            className={`md:col-span-1 ${
              showFilters ? 'block' : 'hidden md:block'
            } space-y-8 pb-8 md:pb-0 border-b md:border-b-0 md:border-r border-border md:pr-8`}
          >
            {/* Price Range */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-sm font-semibold text-foreground">가격</h3>
                {(priceRange[0] !== minPrice || priceRange[1] !== maxPrice) && (
                  <button
                    onClick={() => setPriceRange([minPrice, maxPrice])}
                    className="text-xs text-accent hover:text-accent/80"
                  >
                    초기화
                  </button>
                )}
              </div>
              <Slider
                value={priceRange}
                onValueChange={(value) => setPriceRange(value as [number, number])}
                min={minPrice}
                max={maxPrice}
                step={5000}
                className="mb-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>₩ {priceRange[0].toLocaleString()}</span>
                <span>₩ {priceRange[1].toLocaleString()}</span>
              </div>
            </div>

            {/* Categories */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-sm font-semibold text-foreground">카테고리</h3>
                {selectedCategories.size > 0 && (
                  <button
                    onClick={() => setSelectedCategories(new Set())}
                    className="text-xs text-accent hover:text-accent/80"
                  >
                    초기화
                  </button>
                )}
              </div>
              <div className="space-y-3">
                {CATEGORIES.map((category) => (
                  <div key={category} className="flex items-center gap-3">
                    <Checkbox
                      id={`category-${category}`}
                      checked={selectedCategories.has(category)}
                      onCheckedChange={() => handleCategoryToggle(category)}
                    />
                    <Label
                      htmlFor={`category-${category}`}
                      className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                    >
                      {category}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Reset All Filters */}
            {(searchTerm ||
              selectedCategories.size > 0 ||
              priceRange[0] !== minPrice ||
              priceRange[1] !== maxPrice) && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetFilters}
                className="w-full border-foreground/20"
              >
                <X className="h-4 w-4 mr-2" />
                필터 초기화
              </Button>
            )}
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {filteredProducts.length > 0 ? (
              <>
                <div className="mb-6 text-sm text-muted-foreground">
                  총 <span className="font-semibold text-foreground">{filteredProducts.length}</span>
                  개 상품
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="text-6xl mb-4">✨</div>
                <h3 className="font-serif text-lg text-foreground mb-2">상품을 찾을 수 없습니다</h3>
                <p className="text-sm text-muted-foreground mb-6">다른 검색 또는 필터를 시도해보세요.</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetFilters}
                  className="border-foreground/20"
                >
                  필터 초기화
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <CollectionPageContent />
    </Suspense>
  )
}
