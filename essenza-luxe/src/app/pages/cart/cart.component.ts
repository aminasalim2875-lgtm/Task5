import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  private sub!: Subscription;

  // Pricing details
  subtotal = 0;
  shipping = 0;
  tax = 0;
  total = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.sub = this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.calculatePricing();
    });
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }

  calculatePricing(): void {
    // Calculate subtotal using discounted pricing
    this.subtotal = this.cartItems.reduce((sum, item) => {
      const discountedPrice = Math.round(item.product.price * (1 - item.product.discountPercentage / 100) * 100) / 100;
      return sum + (discountedPrice * item.quantity);
    }, 0);

    // Dynamic Shipping & Tax
    if (this.subtotal > 0) {
      this.shipping = this.subtotal > 200 ? 0 : 15; // Free shipping for orders over $200
      this.tax = Math.round(this.subtotal * 0.08 * 100) / 100; // 8% sales tax
      this.total = Math.round((this.subtotal + this.shipping + this.tax) * 100) / 100;
    } else {
      this.shipping = 0;
      this.tax = 0;
      this.total = 0;
    }
  }

  getDiscountedPrice(item: CartItem): number {
    return Math.round(item.product.price * (1 - item.product.discountPercentage / 100) * 100) / 100;
  }

  increaseQty(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1);
  }

  decreaseQty(item: CartItem): void {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item.product.id, item.quantity - 1);
    }
  }

  removeItem(id: number): void {
    this.cartService.removeFromCart(id);
  }

  clearCart(): void {
    if (confirm('Are you sure you want to empty your premium shopping bag?')) {
      this.cartService.clearCart();
    }
  }
}
