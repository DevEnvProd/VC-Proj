export type VenueCategory = 'Private Club' | 'Casino Resort' | 'Luxury Hotel' | 'Rooftop Bar' | 'Exclusive Lounge';

export interface Venue {
  id: string;
  name: string;
  location: string;
  region: 'Europe' | 'Americas' | 'Asia' | 'Middle East' | 'Oceania';
  category: VenueCategory;
  description: string;
  curatorRating: number;
  image: string;
  gallery: string[];
  review: string;
  features: string[];
  insiderTips: string;
}

export const VENUES: Venue[] = [
  {
    id: 'annabels-london',
    name: "Annabel's",
    location: 'London, UK',
    region: 'Europe',
    category: 'Private Club',
    description: 'An iconic private members club in Berkeley Square, renowned for its opulent interiors and world-class service.',
    curatorRating: 4.9,
    image: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c3d?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1550966842-2849a2208869?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1000'
    ],
    review: "Annabel's remains the gold standard for private clubs globally. Since its relocation to 46 Berkeley Square, the club has expanded its vision while maintaining the intimacy that made it legendary. The Garden is perhaps the most beautiful dining space in London.",
    features: ['24-hour Concierge', 'Multiple Dining Rooms', 'Retractable Glass Roof', 'World-class Art Collection'],
    insiderTips: 'The Rose Room is best for a quiet afternoon tea, while the basement nightclub comes alive after midnight.'
  },
  {
    id: 'marina-bay-sands',
    name: 'Marina Bay Sands',
    location: 'Singapore',
    region: 'Asia',
    category: 'Casino Resort',
    description: 'An architectural marvel featuring the world\'s largest rooftop infinity pool and a premier integrated resort experience.',
    curatorRating: 4.8,
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1559599141-381d7c03742a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1549412650-ef3bb783eece?auto=format&fit=crop&q=80&w=1000'
    ],
    review: "A destination in itself. The SkyPark offers unparalleled views of the Singapore skyline. The integration of luxury shopping, fine dining, and entertainment is seamless.",
    features: ['Infinity Pool', 'ArtScience Museum', 'Luxury Mall', 'Michelin-star Dining'],
    insiderTips: 'Book a Sands Premier Suite for the best views of the nightly light and water show.'
  },
  {
    id: 'hotel-du-cap-eden-roc',
    name: 'Hotel du Cap-Eden-Roc',
    location: 'Antibes, France',
    region: 'Europe',
    category: 'Luxury Hotel',
    description: 'The ultimate playground for the elite on the French Riviera, offering timeless elegance and secluded luxury.',
    curatorRating: 5.0,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1000'
    ],
    review: "There is no place on earth quite like Eden-Roc. The saltwater pool carved into the basalt cliff is iconic. It's the epitome of Old World glamour.",
    features: ['Private Cabanas', 'Saltwater Pool', 'Clay Tennis Courts', 'Private Pier'],
    insiderTips: 'The Bellini Bar at sunset is a mandatory experience for any visitor to the Côte d\'Azur.'
  },
  {
    id: 'oz-cloud-bar',
    name: 'Oz Cloud Bar',
    location: 'Dubai, UAE',
    region: 'Middle East',
    category: 'Rooftop Bar',
    description: 'Perched high above the city, offering 360-degree views of the Burj Khalifa and the Arabian Gulf.',
    curatorRating: 4.7,
    image: 'https://images.unsplash.com/photo-1570126688035-1e6adbd61053?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000'
    ],
    review: "Dubai's most sophisticated rooftop destination. The cocktail program is experimental yet grounded in classics, and the atmosphere is electric yet refined.",
    features: ['Panoramic Views', 'Mixology Lab', 'Live Jazz', 'Shisha Lounge'],
    insiderTips: 'Arrive 30 minutes before sunset to secure the best corner lounge seats.'
  },
  {
    id: 'the-arts-club',
    name: 'The Arts Club',
    location: 'London, UK',
    region: 'Europe',
    category: 'Private Club',
    description: 'A hub for the creative and entrepreneurial elite, blending heritage with contemporary luxury.',
    curatorRating: 4.8,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
    gallery: [],
    review: "Founded by Charles Dickens, this club has evolved into a vibrant contemporary space. The nightclub, Leo's, is one of the most exclusive spots in Mayfair.",
    features: ['Art Gallery', 'Boutique Hotel', 'Nightclub', 'Brasserie'],
    insiderTips: 'Check the members\' calendar for intimate live performances by global artists.'
  },
  {
    id: 'aman-tokyo',
    name: 'Aman Tokyo',
    location: 'Tokyo, Japan',
    region: 'Asia',
    category: 'Luxury Hotel',
    description: 'A sanctuary in the sky, blending traditional Japanese aesthetics with modern minimalist luxury.',
    curatorRating: 4.9,
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1000',
    gallery: [],
    review: "The lobby, designed to resemble the inside of a giant paper lantern, is one of the most breathtaking spaces in Tokyo. The attention to detail is obsessive.",
    features: ['Traditional Onsen', '30-meter Pool', 'Cigar Lounge', 'Wine Cellar'],
    insiderTips: 'The Black Afternoon Tea is a signature experience that requires booking weeks in advance.'
  }
];
