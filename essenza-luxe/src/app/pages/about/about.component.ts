import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  stats = [
    { value: '15+', label: 'Years of Royal Heritage' },
    { value: '120+', label: 'Masterful Fragrances' },
    { value: '45k+', label: 'Satisfied Global Clients' },
    { value: '42', label: 'Boutiques in Luxury Capitals' }
  ];

  craftSteps = [
    {
      num: '01',
      title: 'Ethical Sourcing',
      desc: 'We traverse the world to hand-select rare botanicals, jasmines from Grasse, and precious sandalwood from Mysore.'
    },
    {
      num: '02',
      title: 'Artisanal Distillation',
      desc: 'Using ancestral copper-pot distillation to preserve the pure, untainted botanical nectar of each element.'
    },
    {
      num: '03',
      title: 'Meticulous Aging',
      desc: 'Each master blend undergoes slow aging in controlled environments to unlock unparalleled depth and complexity.'
    },
    {
      num: '04',
      title: 'Elite Bottling',
      desc: 'Encased in custom crystal bottles styled with hand-finished heavy gold caps for ultimate shelf prestige.'
    }
  ];

  gallery = [
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600',
    'https://images.unsplash.com/photo-1594035910387-fea081e64105?w=600',
    'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600',
    'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600',
    'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600',
    'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600'
  ];

  team = [
    {
      name: 'Jean-Louis Valois',
      role: 'Master Nez (Chief Perfumer)',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      desc: 'With 30 years of olfactory creations in Grasse, creating royal signature legacies.'
    },
    {
      name: 'Eleanora Vane',
      role: 'Botanical Lead',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      desc: 'Dedicated botanist securing rare, hand-harvested ingredients globally.'
    },
    {
      name: 'Marcello Laurent',
      role: 'Bottle & Crystal Designer',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      desc: 'Sculpts raw premium crystals into timeless royal keepsakes.'
    }
  ];
}
