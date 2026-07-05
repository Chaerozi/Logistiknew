import { GalleryItem, GalleryCategory } from '../types';

export const galleryCategories: GalleryCategory[] = [
  { id: 'all', label: 'All' },
  { id: 'products', label: 'Products' },
  { id: 'warehouse', label: 'Warehouse' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'operations', label: 'Operations' },
  { id: 'team', label: 'Team' },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-1',
    title: 'Cargo Container Yard',
    category: 'products',
    image: 'https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Our organized container storage facility',
  },
  {
    id: 'gallery-2',
    title: 'Warehouse Operations',
    category: 'warehouse',
    image: 'https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Modern warehousing with automated systems',
  },
  {
    id: 'gallery-3',
    title: 'Delivery Fleet',
    category: 'fleet',
    image: 'https://images.pexels.com/photos/2199691/pexels-photo-2199691.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Our diverse delivery vehicle fleet',
  },
  {
    id: 'gallery-4',
    title: 'Port Operations',
    category: 'operations',
    image: 'https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Sea freight loading operations',
  },
  {
    id: 'gallery-5',
    title: 'Team Meeting',
    category: 'team',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Our dedicated logistics team',
  },
  {
    id: 'gallery-6',
    title: 'Product Packaging',
    category: 'products',
    image: 'https://images.pexels.com/photos/4397895/pexels-photo-4397895.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Careful handling and packaging',
  },
  {
    id: 'gallery-7',
    title: 'Distribution Center',
    category: 'warehouse',
    image: 'https://images.pexels.com/photos/4393637/pexels-photo-4393637.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Central distribution hub',
  },
  {
    id: 'gallery-8',
    title: 'Truck Fleet',
    category: 'fleet',
    image: 'https://images.pexels.com/photos/1115905/pexels-photo-1115905.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Long-haul delivery trucks',
  },
  {
    id: 'gallery-9',
    title: 'Loading Process',
    category: 'operations',
    image: 'https://images.pexels.com/photos/1696187/pexels-photo-1696187.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Efficient cargo loading operations',
  },
  {
    id: 'gallery-10',
    title: 'Office Team',
    category: 'team',
    image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Our professional office staff',
  },
  {
    id: 'gallery-11',
    title: 'Cargo Ship',
    category: 'operations',
    image: 'https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Sea freight transportation',
  },
  {
    id: 'gallery-12',
    title: 'Cold Storage',
    category: 'warehouse',
    image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Temperature-controlled storage',
  },
];
