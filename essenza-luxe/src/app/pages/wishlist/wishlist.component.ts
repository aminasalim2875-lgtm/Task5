import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit, OnDestroy {
  wishlistItems: Product[] = [];
  private sub!: Subscription;

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.sub = this.wishlistService.wishlist$.subscribe(items => {
      this.wishlistItems = items;
    });
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }

  moveToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.wishlistService.removeFromWishlist(product.id);
    alert(`"${product.title}" has been moved to your shopping bag!`);
  }

  removeFromWishlist(id: number): void {
    this.wishlistService.removeFromWishlist(id);
  }

  clearAll(): void {
    if (confirm('Are you sure you want to clear your premium wishlist?')) {
      this.wishlistService.clearWishlist();
    }
  }

  getDiscountedPrice(product: Product): number {
    return Math.round(product.price * (1 - product.discountPercentage / 100) * 100) / 100;
  }
}
