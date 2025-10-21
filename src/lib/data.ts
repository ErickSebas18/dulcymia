import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Fallback to a default image if not found
    return {
      imageUrl: "https://picsum.photos/seed/default/400/300",
      imageHint: "snack",
    };
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  imageHint: string;
  tags: ('salty' | 'sweet' | 'crunchy' | 'healthy')[];
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Salty Potato Crisps',
    description: 'Perfectly thin and crispy, with a satisfying saltiness.',
    price: '$2.99',
    imageUrl: findImage('chips').imageUrl,
    imageHint: findImage('chips').imageHint,
    tags: ['salty', 'crunchy'],
  },
  {
    id: '2',
    name: 'Twisted Pretzels',
    description: 'Classic baked pretzels, lightly salted and endlessly snackable.',
    price: '$3.49',
    imageUrl: findImage('pretzels').imageUrl,
    imageHint: findImage('pretzels').imageHint,
    tags: ['salty', 'crunchy'],
  },
  {
    id: '3',
    name: 'Cinema-Style Popcorn',
    description: 'Fluffy popcorn with a rich buttery flavor, just like at the movies.',
    price: '$4.99',
    imageUrl: findImage('popcorn').imageUrl,
    imageHint: findImage('popcorn').imageHint,
    tags: ['salty'],
  },
  {
    id: '4',
    name: 'Gourmet Choco-Chip Cookies',
    description: 'Soft, chewy, and packed with molten chocolate chips.',
    price: '$5.99',
    imageUrl: findImage('cookies').imageUrl,
    imageHint: findImage('cookies').imageHint,
    tags: ['sweet'],
  },
  {
    id: '5',
    name: 'Rainbow Gummy Bears',
    description: 'Fruity, chewy, and fun. A sweet treat for all ages.',
    price: '$2.79',
    imageUrl: findImage('gummy-bears').imageUrl,
    imageHint: findImage('gummy-bears').imageHint,
    tags: ['sweet'],
  },
  {
    id: '6',
    name: 'Celebration Cupcake',
    description: 'A light vanilla sponge with sweet frosting and colorful sprinkles.',
    price: '$3.99',
    imageUrl: findImage('cupcake').imageUrl,
    imageHint: findImage('cupcake').imageHint,
    tags: ['sweet'],
  },
  {
    id: '7',
    name: 'Hearty Trail Mix',
    description: 'A wholesome mix of nuts, seeds, and dried fruit for a healthy energy boost.',
    price: '$6.49',
    imageUrl: findImage('nuts-mix').imageUrl,
    imageHint: findImage('nuts-mix').imageHint,
    tags: ['healthy', 'crunchy', 'sweet'],
  },
  {
    id: '8',
    name: 'Artisanal Dark Chocolate',
    description: 'Rich, intense, and smooth 70% cacao chocolate bar.',
    price: '$4.50',
    imageUrl: findImage('chocolate-bar').imageUrl,
    imageHint: findImage('chocolate-bar').imageHint,
    tags: ['sweet', 'healthy'],
  },
];

export type Promotion = {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    imageHint: string;
};

export const promotions: Promotion[] = [
    {
        id: '1',
        title: 'Family Pack Frenzy!',
        description: 'Get 20% off all family-sized snack packs this weekend. Perfect for sharing!',
        imageUrl: findImage('promo-1').imageUrl,
        imageHint: findImage('promo-1').imageHint,
    },
    {
        id: '2',
        title: 'Sweet Tooth Special',
        description: 'Buy one, get one free on all our sweet treats. Double the delight!',
        imageUrl: findImage('promo-2').imageUrl,
        imageHint: findImage('promo-2').imageHint,
    }
];
