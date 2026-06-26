import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private wishlistItems: Product[] = [];
  private wishlistSubject = new BehaviorSubject<Product[]>([]);
  wishlist$ = this.wishlistSubject.asObservable();

  constructor() {
    this.loadFromStorage();
  }

  addToWishlist(product: Product): void {
    if (!this.isInWishlist(product.id)) {
      this.wishlistItems.push(product);
      this.updateWishlist();
    }
  }

  removeFromWishlist(productId: number): void {
    this.wishlistItems = this.wishlistItems.filter(item => item.id !== productId);
    this.updateWishlist();
  }

  toggleWishlist(product: Product): void {
    if (this.isInWishlist(product.id)) {
      this.removeFromWishlist(product.id);
    } else {
      this.addToWishlist(product);
    }
  }

  isInWishlist(productId: number): boolean {
    return this.wishlistItems.some(item => item.id === productId);
  }

  getWishlistItems(): Product[] {
    return [...this.wishlistItems];
  }

  getWishlistCount(): number {
    return this.wishlistItems.length;
  }

  clearWishlist(): void {
    this.wishlistItems = [];
    this.updateWishlist();
  }

  private updateWishlist(): void {
    this.wishlistSubject.next([...this.wishlistItems]);
    this.saveToStorage();
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem('essenza_wishlist', JSON.stringify(this.wishlistItems));
    } catch (e) {}
  }

  private loadFromStorage(): void {
    try {
      const saved = localStorage.getItem('essenza_wishlist');
      if (saved) {
        this.wishlistItems = JSON.parse(saved);
        this.wishlistSubject.next([...this.wishlistItems]);
      }
    } catch (e) {}
  }
}
