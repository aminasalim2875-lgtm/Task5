import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-perfume-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './perfume-card.component.html',
  styleUrl: './perfume-card.component.scss'
})
export class PerfumeCardComponent {
  @Input() product!: Product;

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService
  ) {}

  get isInWishlist(): boolean {
    return this.wishlistService.isInWishlist(this.product.id);
  }

  get isInCart(): boolean {
    return this.cartService.isInCart(this.product.id);
  }

  toggleWishlist(event: Event): void {
    event.stopPropagation();
    this.wishlistService.toggleWishlist(this.product);
  }

  addToCart(event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(this.product);
  }

  getStars(): number[] {
    return Array(5).fill(0).map((_, i) => i < Math.round(this.product.rating) ? 1 : 0);
  }

  getDiscountedPrice(): number {
    return Math.round(this.product.price * (1 - this.product.discountPercentage / 100) * 100) / 100;
  }
}
