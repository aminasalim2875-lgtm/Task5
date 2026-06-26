import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { PerfumeCardComponent } from '../../components/perfume-card/perfume-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, PerfumeCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  trendingProducts: Product[] = [];
  loading = true;

  carouselSlides = [
    { title: 'Luxury Perfumes', subtitle: 'Crafted for the Connoisseur', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200' },
    { title: 'Men\'s Collection', subtitle: 'Bold & Sophisticated Scents', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=1200' },
    { title: 'Women\'s Perfumes', subtitle: 'Elegance in Every Drop', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=1200' },
    { title: 'Oud Collection', subtitle: 'The Essence of Arabia', image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=1200' },
    { title: 'Limited Edition', subtitle: 'Exclusive & Rare', image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=1200' }
  ];

  collections = [
    { name: 'Men\'s Collection', icon: 'fas fa-mars', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600', desc: 'Powerful & commanding fragrances' },
    { name: 'Women\'s Collection', icon: 'fas fa-venus', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600', desc: 'Feminine elegance & grace' },
    { name: 'Luxury Collection', icon: 'fas fa-crown', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600', desc: 'The pinnacle of perfumery' },
    { name: 'Oud Collection', icon: 'fas fa-star', image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600', desc: 'Rich oriental masterpieces' },
    { name: 'Exclusive Edition', icon: 'fas fa-gem', image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600', desc: 'Limited & rare fragrances' }
  ];

  features = [
    { icon: 'fas fa-certificate', title: '100% Authentic', desc: 'Every product is verified and guaranteed authentic from authorized distributors.' },
    { icon: 'fas fa-gift', title: 'Luxury Packaging', desc: 'Each order comes in premium gift-ready packaging with a satin ribbon.' },
    { icon: 'fas fa-globe-americas', title: 'Worldwide Shipping', desc: 'We deliver luxury fragrances to over 100 countries with express options.' },
    { icon: 'fas fa-award', title: 'Premium Quality', desc: 'Only the finest ingredients from master perfumers around the world.' },
    { icon: 'fas fa-shield-alt', title: 'Secure Payments', desc: 'SSL encrypted transactions with multiple secure payment methods.' },
    { icon: 'fas fa-undo-alt', title: 'Easy Returns', desc: '30-day hassle-free returns with full refund guarantee.' }
  ];

  testimonials = [
    { name: 'Isabella Laurent', role: 'Fashion Designer', text: 'Essenza Luxe transformed my fragrance experience. The Oud Collection is absolutely divine — pure artistry in a bottle.', rating: 5, avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { name: 'Alexander Chen', role: 'Art Collector', text: 'The attention to detail, from the packaging to the scent itself, is unmatched. This is true luxury redefined.', rating: 5, avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Sophia Rodriguez', role: 'CEO, Vogue Paris', text: 'I have been wearing luxury perfumes for decades, and Essenza Luxe offers the most refined collection I have ever encountered.', rating: 5, avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { name: 'James Mitchell', role: 'Brand Consultant', text: 'From the first spritz, you know this is something special. Essenza Luxe is the gold standard in luxury fragrance.', rating: 5, avatar: 'https://randomuser.me/api/portraits/men/75.jpg' }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.trendingProducts = products.slice(0, 8);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }
}
