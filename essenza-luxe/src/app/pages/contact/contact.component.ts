import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup;
  submitted = false;
  successMessage = '';

  contacts = [
    {
      icon: 'fas fa-map-marked-alt',
      title: 'Our Flagship Lounge',
      line1: '42 Rue de la Paix',
      line2: '75002 Paris, France'
    },
    {
      icon: 'fas fa-phone-alt',
      title: 'VIP Support Hotline',
      line1: '+33 1 42 68 53 00',
      line2: 'Mon - Sat: 10AM - 9PM'
    },
    {
      icon: 'fas fa-envelope-open-text',
      title: 'Electronic Correspondence',
      line1: 'lounge&#64;essenzaluxe.com',
      line2: 'press&#64;essenzaluxe.com'
    }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.valid) {
      const formValue = this.contactForm.value;
      console.log('Sending boutique inquiry:', formValue);
      
      // Simulate API submit response
      this.successMessage = `Thank you, ${formValue.name}. Your inquiry regarding "${formValue.subject}" has been successfully delivered. Our boutique concierge will contact you shortly.`;
      
      this.contactForm.reset();
      this.submitted = false;

      // Clear message after 6 seconds
      setTimeout(() => {
        this.successMessage = '';
      }, 6000);
    }
  }

  get f() {
    return this.contactForm.controls;
  }
}
