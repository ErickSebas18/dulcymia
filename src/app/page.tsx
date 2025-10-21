import Hero from '@/components/landing/Hero';
import Promotions from '@/components/landing/Promotions';
import ProductCatalog from '@/components/landing/ProductCatalog';
import AiSnackRecommender from '@/components/landing/AiSnackRecommender';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Promotions />
      <ProductCatalog />
      <AiSnackRecommender />
    </>
  );
}
