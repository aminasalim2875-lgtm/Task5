import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { PerfumeCardComponent } from '../../components/perfume-card/perfume-card.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PerfumeCardComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.scss'
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  loading = true;

  searchQuery = '';
  selectedCategory = 'All';
  selectedSort = 'featured';

  categories = [
    'All',
    'Men\'s Fragrance',
    'Women\'s Fragrance',
    'Unisex',
    'Luxury Collection',
    'Oud Collection',
    'Exclusive Edition'
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching perfumes:', err);
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    let result = [...this.products];

    // Filter by Category
    if (this.selectedCategory !== 'All') {
      result = result.filter(p => p.category === this.selectedCategory);
    }

    // Filter by Search Query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sort Products
    if (this.selectedSort === 'price-low') {
      result.sort((a, b) => this.getDiscountedPrice(a) - this.getDiscountedPrice(b));
    } else if (this.selectedSort === 'price-high') {
      result.sort((a, b) => this.getDiscountedPrice(b) - this.getDiscountedPrice(a));
    } else if (this.selectedSort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    this.filteredProducts = result;
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.applyFilters();
  }

  onSearch(): void {
    this.applyFilters();
  }

  onSortChange(): void {
    this.applyFilters();
  }

  getDiscountedPrice(product: Product): number {
    return Math.round(product.price * (1 - product.discountPercentage / 100) * 100) / 100;
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = 'All';
    this.selectedSort = 'featured';
    this.applyFilters();
  }
}
