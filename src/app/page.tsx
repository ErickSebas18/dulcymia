'use client';
import Hero from '@/components/landing/Hero';
import Promotions from '@/components/landing/Promotions';
import ProductCatalog from '@/components/landing/ProductCatalog';
import BuildACombo, {type ComboItem} from '@/components/landing/BuildACombo';
import { type Promotion } from '@/lib/data';
import { useState } from 'react';

export default function HomePage() {
  const [cartItems, setCartItems] = useState<ComboItem[]>([]);

  return (
    <>
      <Hero />
      <Promotions />
      <ProductCatalog />
      <BuildACombo cartItems={cartItems} setCartItems={setCartItems}/>
    </>
  );
}
