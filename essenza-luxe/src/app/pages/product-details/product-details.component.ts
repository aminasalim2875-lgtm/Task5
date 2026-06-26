import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { Product } from '../../models/product.model';
import { PerfumeCardComponent } from '../../components/perfume-card/perfume-card.component';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PerfumeCardComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit, OnDestroy {
  product!: Product;
  similarProducts: Product[] = [];
  loading = true;
  quantity = 1;

  // Custom notes generated for this luxurious scent experience
  topNotes: string[] = [];
  middleNotes: string[] = [];
  baseNotes: string[] = [];

  private routeSub!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService
  ) {}

  ngOnInit(): void {
    // Listen to parameter changes to handle "Similar Perfume" clicks
    this.routeSub = this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadProductDetails(id);
    });
  }

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  loadProductDetails(id: number): void {
    this.loading = true;
    this.quantity = 1;
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        
        // Generate luxurious scent notes
        const notes = this.productService.getRandomNotes();
        this.topNotes = notes.top;
        this.middleNotes = notes.middle;
        this.baseNotes = notes.base;

        // Fetch similar perfumes
        this.loadSimilarProducts(product.category, product.id);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching perfume details:', err);
        this.loading = false;
      }
    });
  }

  loadSimilarProducts(category: string, currentId: number): void {
    this.productService.getProductsByCategory(category).subscribe({
      next: (products) => {
        // Exclude current product and take at most 4 items
        this.similarProducts = products
          .filter(p => p.id !== currentId)
          .slice(0, 4);
      }
    });
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < Math.round(rating) ? 1 : 0);
  }

  getDiscountedPrice(): number {
    return Math.round(this.product.price * (1 - this.product.discountPercentage / 100) * 100) / 100;
  }

  increaseQty(): void {
    this.quantity++;
  }

  decreaseQty(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  get isInWishlist(): boolean {
    return this.product ? this.wishlistService.isInWishlist(this.product.id) : false;
  }

  get isInCart(): boolean {
    return this.product ? this.cartService.isInCart(this.product.id) : false;
  }

  toggleWishlist(): void {
    this.wishlistService.toggleWishlist(this.product);
  }

  addToCart(): void {
    this.cartService.addToCart(this.product, this.quantity);
    alert(`${this.quantity} x "${this.product.title}" added to your shopping bag!`);
  }
}
