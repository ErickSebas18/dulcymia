import Hero from '@/components/landing/Hero';
import Promotions from '@/components/landing/Promotions';
import ProductCatalog from '@/components/landing/ProductCatalog';
import BuildACombo from '@/components/landing/BuildACombo';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Promotions />
      <ProductCatalog />
      <BuildACombo />
    </>
  );
}
