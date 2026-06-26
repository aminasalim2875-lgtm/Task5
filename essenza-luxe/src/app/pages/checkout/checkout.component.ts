import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit, OnDestroy {
  checkoutForm!: FormGroup;
  submitted = false;
  orderPlaced = false;
  orderNumber = '';
  
  cartItems: CartItem[] = [];
  private sub!: Subscription;

  // Billing pricing parameters
  subtotal = 0;
  shipping = 0;
  tax = 0;
  total = 0;

  selectedPayment = 'credit-card';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    // Populate form
    this.checkoutForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9\\+\\-\\s]{8,15}$')]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9a-zA-Z\\s]{4,10}$')]],
      
      // Payment parameters
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]],
      cardExpiry: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])\\/?([0-9]{2})$')]],
      cardCvv: ['', [Validators.required, Validators.pattern('^[0-9]{3,4}$')]],
      upiId: ['']
    });

    // Sub to Cart changes
    this.sub = this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.calculatePricing();
    });

    // Listen to payment changes to dynamically toggle validation requirements
    this.checkoutForm.get('cardNumber')?.setValidators([Validators.required, Validators.pattern('^[0-9]{16}$')]);
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }

  calculatePricing(): void {
    this.subtotal = this.cartItems.reduce((sum, item) => {
      const discountedPrice = Math.round(item.product.price * (1 - item.product.discountPercentage / 100) * 100) / 100;
      return sum + (discountedPrice * item.quantity);
    }, 0);

    if (this.subtotal > 0) {
      this.shipping = this.subtotal > 200 ? 0 : 15;
      this.tax = Math.round(this.subtotal * 0.08 * 100) / 100;
      this.total = Math.round((this.subtotal + this.shipping + this.tax) * 100) / 100;
    } else {
      this.shipping = 0;
      this.tax = 0;
      this.total = 0;
    }
  }

  selectPaymentMethod(method: string): void {
    this.selectedPayment = method;

    const cardNum = this.checkoutForm.get('cardNumber');
    const cardExp = this.checkoutForm.get('cardExpiry');
    const cardCvv = this.checkoutForm.get('cardCvv');
    const upi = this.checkoutForm.get('upiId');

    // Reset validations
    cardNum?.clearValidators();
    cardExp?.clearValidators();
    cardCvv?.clearValidators();
    upi?.clearValidators();

    if (method === 'credit-card') {
      cardNum?.setValidators([Validators.required, Validators.pattern('^[0-9]{16}$')]);
      cardExp?.setValidators([Validators.required, Validators.pattern('^(0[1-9]|1[0-2])\\/?([0-9]{2})$')]);
      cardCvv?.setValidators([Validators.required, Validators.pattern('^[0-9]{3,4}$')]);
    } else if (method === 'upi') {
      upi?.setValidators([Validators.required, Validators.pattern('^.+@.+$')]);
    }

    cardNum?.updateValueAndValidity();
    cardExp?.updateValueAndValidity();
    cardCvv?.updateValueAndValidity();
    upi?.updateValueAndValidity();
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.checkoutForm.valid) {
      console.log('Processing luxury order for total:', this.total);
      
      // Generate Order details
      this.orderNumber = 'EZL-' + Math.floor(100000 + Math.random() * 900000);
      this.orderPlaced = true;

      // Clear the Shopping Cart
      this.cartService.clearCart();
    }
  }

  get f() {
    return this.checkoutForm.controls;
  }

  getDiscountedPrice(item: CartItem): number {
    return Math.round(item.product.price * (1 - item.product.discountPercentage / 100) * 100) / 100;
  }
}
