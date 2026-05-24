export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  colors: string[]
  sizes: string[]
}

export const products: Record<string, Product[]> = {
  'spring-summer-2026': [
    {
      id: 'ss-001',
      name: '클래식 린넨 셔츠',
      category: '셔츠',
      price: 89000,
      image: '/placeholder.jpg',
      colors: ['흰색', '베이지', '라이트 블루'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'ss-002',
      name: '슬림핏 면청바지',
      category: '바지',
      price: 99000,
      image: '/placeholder.jpg',
      colors: ['네이비', '라이트 데님', '검은색'],
      sizes: ['28', '30', '32', '34', '36']
    },
    {
      id: 'ss-003',
      name: '플로우 드레스',
      category: '드레스',
      price: 149000,
      image: '/placeholder.jpg',
      colors: ['크림', '연분홍', '라이트 그레이'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'ss-004',
      name: '오버사이즈 블레이저',
      category: '재킷',
      price: 189000,
      image: '/placeholder.jpg',
      colors: ['검은색', '베이지', '회색'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'ss-005',
      name: '스트라이프 스캬프',
      category: '액세서리',
      price: 49000,
      image: '/placeholder.jpg',
      colors: ['네이비×흰색', '갈색×크림'],
      sizes: ['ONE SIZE']
    },
    {
      id: 'ss-006',
      name: '가더린 스커트',
      category: '스커트',
      price: 129000,
      image: '/placeholder.jpg',
      colors: ['검은색', '카키', '회색'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'ss-007',
      name: '콜튼 기본 티셔츠',
      category: '티셔츠',
      price: 45000,
      image: '/placeholder.jpg',
      colors: ['흰색', '검은색', '회색', '네이비'],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'ss-008',
      name: '와이드 팬츠',
      category: '바지',
      price: 119000,
      image: '/placeholder.jpg',
      colors: ['베이지', '검은색', '화이트'],
      sizes: ['28', '30', '32', '34', '36']
    },
    {
      id: 'ss-009',
      name: '미니 크로스백',
      category: '가방',
      price: 199000,
      image: '/placeholder.jpg',
      colors: ['검은색', '카라멜', '버건디'],
      sizes: ['ONE SIZE']
    },
    {
      id: 'ss-010',
      name: '레이어드 니트',
      category: '니트',
      price: 109000,
      image: '/placeholder.jpg',
      colors: ['크림', '라이트 그레이', '버터'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'ss-011',
      name: '테일러드 팬츠',
      category: '바지',
      price: 139000,
      image: '/placeholder.jpg',
      colors: ['검은색', '차콜', '회색'],
      sizes: ['28', '30', '32', '34', '36']
    },
    {
      id: 'ss-012',
      name: '싱글 브레스트 코트',
      category: '코트',
      price: 299000,
      image: '/placeholder.jpg',
      colors: ['검은색', '회색', '캐멀'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    }
  ],
  'essentials': [
    {
      id: 'es-001',
      name: '화이트 크루넥 티',
      category: '티셔츠',
      price: 39000,
      image: '/placeholder.jpg',
      colors: ['흰색'],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'es-002',
      name: '클래식 블랙 팬츠',
      category: '바지',
      price: 99000,
      image: '/placeholder.jpg',
      colors: ['검은색'],
      sizes: ['28', '30', '32', '34', '36', '38']
    },
    {
      id: 'es-003',
      name: '기본 면 셔츠',
      category: '셔츠',
      price: 69000,
      image: '/placeholder.jpg',
      colors: ['흰색', '라이트 블루', '옅은 핑크'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'es-004',
      name: '클래식 데님',
      category: '바지',
      price: 89000,
      image: '/placeholder.jpg',
      colors: ['다크 데님', '라이트 데님'],
      sizes: ['28', '30', '32', '34', '36']
    }
  ],
  'limited-edition': [
    {
      id: 'le-001',
      name: '아트스트 콜렉션 셔츠',
      category: '셔츠',
      price: 159000,
      image: '/placeholder.jpg',
      colors: ['멀티'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'le-002',
      name: '프린트 드레스',
      category: '드레스',
      price: 199000,
      image: '/placeholder.jpg',
      colors: ['패턴'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'le-003',
      name: '프리미엄 울 코트',
      category: '코트',
      price: 399000,
      image: '/placeholder.jpg',
      colors: ['검은색', '버건디'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    }
  ]
}

export function getCollectionSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/\//g, '-')
}

export function getTitleFromSlug(slug: string): string {
  const slugToTitle: Record<string, string> = {
    'spring-summer-2026': 'Spring/Summer 2026',
    'essentials': 'Essentials',
    'limited-edition': 'Limited Edition'
  }
  return slugToTitle[slug] || slug
}

export function getCollectionDescription(slug: string): string {
  const descriptions: Record<string, string> = {
    'spring-summer-2026': '봄의 생동감과 여름의 자유로움을 담은 새로운 컬렉션',
    'essentials': '시간이 지나도 변치 않는 클래식 아이템들',
    'limited-edition': '한정판으로 만나는 특별한 디자인'
  }
  return descriptions[slug] || ''
}
