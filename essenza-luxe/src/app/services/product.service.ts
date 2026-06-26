import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of, catchError } from 'rxjs';
import { Product, ApiResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://dummyjson.com/products/category/fragrances';

  // Master List of 12 Premium Luxury Perfumes with High-Resolution Unsplash Images
  private customPerfumes: Product[] = [
    {
      id: 101,
      title: 'Velvet Noir Intense',
      description: 'A dark, hypnotic blend of black cherry, roasted almond, and rich Turkish rose, settled on a warm bed of patchouli and vanilla absolute. Designed for bold, unforgettable evenings.',
      price: 185.00,
      discountPercentage: 12,
      rating: 4.9,
      stock: 14,
      brand: 'Essenza Luxe',
      category: 'Luxury Collection',
      thumbnail: 'https://images.unsplash.com/photo-1594035910387-fea081e64105?w=600',
      images: ['https://images.unsplash.com/photo-1594035910387-fea081e64105?w=600']
    },
    {
      id: 102,
      title: 'Oud Prestige Imperial',
      description: 'The golden crown of eastern alchemy. Rich, smoky agarwood paired with spicy saffron, warm amber, and dry cedar. An authoritative fragrance symbolizing royal lineage and high prestige.',
      price: 245.00,
      discountPercentage: 5,
      rating: 4.8,
      stock: 8,
      brand: 'Oud Prestige',
      category: 'Oud Collection',
      thumbnail: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600',
      images: ['https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600']
    },
    {
      id: 103,
      title: 'Maison Royale Homme',
      description: 'A powerful, fresh masculine legacy. Sparkling calabrian bergamot and sharp pink pepper give way to earth-grown vetiver, robust patchouli, and clean marine ambroxan.',
      price: 160.00,
      discountPercentage: 15,
      rating: 4.7,
      stock: 22,
      brand: 'Maison Royale',
      category: 'Men\'s Fragrance',
      thumbnail: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600',
      images: ['https://images.unsplash.com/photo-1541643600914-78b084683601?w=600']
    },
    {
      id: 104,
      title: 'Rosa Imperiale',
      description: 'A breathtaking fresh garden of delicate damask rose petals, powdered iris, and absolute jasmines, enveloped in white musk and soft sweet amber. Pure feminine grace and high elegance.',
      price: 155.00,
      discountPercentage: 10,
      rating: 4.6,
      stock: 19,
      brand: 'Rosa Imperiale',
      category: 'Women\'s Fragrance',
      thumbnail: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600',
      images: ['https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600']
    },
    {
      id: 105,
      title: 'Aqua di Lusso',
      description: 'Crisp, invigorating, and beautifully modern. Zesty lemon pulp, green apple slices, and sweet mandarin resting on clean sea salt minerals, driftwood, and transparent light musk.',
      price: 135.00,
      discountPercentage: 8,
      rating: 4.5,
      stock: 25,
      brand: 'Aqua di Lusso',
      category: 'Unisex',
      thumbnail: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600',
      images: ['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600']
    },
    {
      id: 106,
      title: 'Ambre Dorée',
      description: 'A warm, enveloping golden liquid luxury. Rich resinous labdanum, sweet vanilla, benzoin, and rich sandalwood creating a cozy, comforting scent bubble that lingers for days.',
      price: 195.00,
      discountPercentage: 20,
      rating: 4.9,
      stock: 6,
      brand: 'Ambre Dorée',
      category: 'Exclusive Edition',
      thumbnail: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600',
      images: ['https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600']
    },
    {
      id: 107,
      title: 'Nuit Éternelle',
      description: 'An absolute tribute to the mystery of the dark. Warm cardamoms, roasted coffee beans, black pepper, and rich leather settled on sweet vanilla absolute and smoked cedarwood.',
      price: 175.00,
      discountPercentage: 0,
      rating: 4.8,
      stock: 12,
      brand: 'Nuit Éternelle',
      category: 'Luxury Collection',
      thumbnail: 'https://images.unsplash.com/photo-1615655404746-8f058e875752?w=600',
      images: ['https://images.unsplash.com/photo-1615655404746-8f058e875752?w=600']
    },
    {
      id: 108,
      title: 'Santal Supreme',
      description: 'A milky, rich sandalwood masterpiece. Dried papyrus grass, cardamom spice, violet leaf, and leather notes layered over dry cedarwood and sweet cream amber.',
      price: 165.00,
      discountPercentage: 10,
      rating: 4.7,
      stock: 15,
      brand: 'Santal Supreme',
      category: 'Unisex',
      thumbnail: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600',
      images: ['https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600']
    },
    {
      id: 109,
      title: 'Fleur de Cristal',
      description: 'Sparkling floral purity. Sweet tuberose, jasmine buds, lily of the valley, and green notes, dryed down to cedarwood and creamy musk. Encased in beautiful glass design.',
      price: 140.00,
      discountPercentage: 5,
      rating: 4.6,
      stock: 17,
      brand: 'Fleur de Cristal',
      category: 'Women\'s Fragrance',
      thumbnail: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600',
      images: ['https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600']
    },
    {
      id: 110,
      title: 'Noir Absolu flask',
      description: 'Mysterious, smoky, and elegant. Dry tobacco leaves, tonka bean, cacao absolute, and dry fruits finished with sweet wood saps and amber. A highly prestigious fragrance signature.',
      price: 210.00,
      discountPercentage: 12,
      rating: 4.9,
      stock: 10,
      brand: 'Noir Absolu',
      category: 'Exclusive Edition',
      thumbnail: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=600',
      images: ['https://images.unsplash.com/photo-1617897903246-719242758050?w=600']
    },
    {
      id: 111,
      title: 'Oud Wood Gold',
      description: 'An ultimate formulation of pure cambodian oud, cardamom spices, sweet vanilla beans, and heavy vetiver grass. A warm, woody blend for formal royal luxury gatherings.',
      price: 250.00,
      discountPercentage: 8,
      rating: 4.9,
      stock: 7,
      brand: 'Oud Prestige',
      category: 'Oud Collection',
      thumbnail: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600',
      images: ['https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600']
    },
    {
      id: 112,
      title: 'Orient Express',
      description: 'A mystical sensory journey across the East. Saffron, pink pepper, warm cinnamon, absolute rose, dry cedarwood, sweet honey, musk, and patchouli saps.',
      price: 180.00,
      discountPercentage: 15,
      rating: 4.7,
      stock: 13,
      brand: 'Orient Express',
      category: 'Luxury Collection',
      thumbnail: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=600',
      images: ['https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=600']
    }
  ];

  private fragranceNotes = {
    top: ['Bergamot', 'Pink Pepper', 'Cardamom', 'Mandarin', 'Saffron', 'Grapefruit', 'Lemon Zest', 'Green Apple'],
    middle: ['Rose', 'Jasmine', 'Iris', 'Tuberose', 'Violet', 'Ylang-Ylang', 'Magnolia', 'Peony'],
    base: ['Sandalwood', 'Vetiver', 'Musk', 'Amber', 'Oud', 'Vanilla', 'Cedar', 'Patchouli']
  };

  private categories = ['Men\'s Fragrance', 'Women\'s Fragrance', 'Unisex', 'Luxury Collection', 'Oud Collection', 'Exclusive Edition'];
  private perfumeBrands = ['Essenza Luxe', 'Maison Royale', 'Oud Prestige', 'Velvet Noir', 'Ambre Dorée', 'Rosa Imperiale', 'Nuit Éternelle', 'Aqua di Lusso', 'Santal Supreme', 'Fleur de Cristal', 'Orient Express', 'Noir Absolu'];

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Product[]> {
    return this.http.get<ApiResponse>(this.apiUrl).pipe(
      map(response => {
        // Transform the 5 real fragrances returned by DummyJSON API to look premium
        const apiPerfumes = response.products.map(p => this.transformProduct(p));
        // Return a merged catalog of real DummyJSON perfumes + our gorgeous custom perfumes
        return [...apiPerfumes, ...this.customPerfumes];
      }),
      catchError(() => {
        // Fallback gracefully to custom list if offline or API issues
        return of(this.customPerfumes);
      })
    );
  }

  getProductById(id: number): Observable<Product> {
    // If the ID belongs to our custom perfumes, find and return it
    const custom = this.customPerfumes.find(p => p.id === id);
    if (custom) {
      return of(custom);
    }

    // Otherwise, query the DummyJSON API
    return this.http.get<Product>(`https://dummyjson.com/products/${id}`).pipe(
      map(product => this.transformProduct(product)),
      catchError(() => {
        // Safe fallback in case of errors
        return of(this.customPerfumes[0]);
      })
    );
  }

  searchProducts(query: string): Observable<Product[]> {
    return this.getAllProducts().pipe(
      map(products => {
        if (!query.trim()) return products;
        const q = query.toLowerCase().trim();
        return products.filter(p =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      })
    );
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.getAllProducts().pipe(
      map(products => products.filter(p =>
        p.category.toLowerCase().includes(category.toLowerCase())
      ))
    );
  }

  private transformProduct(product: Product): Product {
    // Apply elegant pricing and details to the API's fragrance items so they blend in perfectly
    const brandIndex = product.id % this.perfumeBrands.length;
    const catIndex = product.id % this.categories.length;

    // Use nice Unsplash perfume images instead of DummyJSON default low-res images for products
    const premiumImages: { [key: number]: string } = {
      11: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600', // Sauvage style
      12: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600', // Coco Noir style
      13: 'https://images.unsplash.com/photo-1594035910387-fea081e64105?w=600', // Velvet Noir style
      14: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600', // Aqua style
      15: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600'  // Oud style
    };

    const premiumImage = premiumImages[product.id] || product.thumbnail;

    return {
      ...product,
      brand: product.brand || this.perfumeBrands[brandIndex],
      category: this.categories[catIndex],
      price: Math.round((product.price * 2.5 + 50) * 100) / 100,
      thumbnail: premiumImage,
      images: [premiumImage]
    };
  }

  getFragranceNotes(): { top: string[]; middle: string[]; base: string[] } {
    return this.fragranceNotes;
  }

  getRandomNotes(): { top: string[]; middle: string[]; base: string[] } {
    const pick = (arr: string[], count: number) => {
      const shuffled = [...arr].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count);
    };
    return {
      top: pick(this.fragranceNotes.top, 3),
      middle: pick(this.fragranceNotes.middle, 3),
      base: pick(this.fragranceNotes.base, 3)
    };
  }
}
