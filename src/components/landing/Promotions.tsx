import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { promotions, type Promotion } from '@/lib/data';
import Image from 'next/image';

const PromotionCard = ({ promotion }: { promotion: Promotion }) => {
  return (
    <Card className="overflow-hidden bg-accent/50 border-accent shadow-lg transition-transform hover:scale-105 duration-300">
      <CardHeader className="p-0">
        <div className="relative w-full h-48">
            <Image
            src={promotion.imageUrl}
            alt={promotion.title}
            fill
            className="object-cover"
            data-ai-hint={promotion.imageHint}
            sizes="(max-width: 768px) 100vw, 50vw"
            />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="font-headline text-primary">{promotion.title}</CardTitle>
        <CardDescription className="mt-2 text-foreground/80">{promotion.description}</CardDescription>
      </CardContent>
    </Card>
  );
};

const Promotions = () => {
  return (
    <section id="promotions" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">
              Special Offers
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Don't miss out on our delicious deals and seasonal promotions!
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-2 pt-12">
          {promotions.map((promo) => (
            <PromotionCard key={promo.id} promotion={promo} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;
