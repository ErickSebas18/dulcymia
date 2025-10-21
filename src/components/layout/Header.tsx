import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Cookie className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">SnackWave</span>
          </Link>
          <nav className="hidden space-x-6 text-sm font-medium md:flex">
            <Link
              href="#products"
              className="transition-colors hover:text-primary"
            >
              Products
            </Link>
            <Link
              href="#promotions"
              className="transition-colors hover:text-primary"
            >
              Promotions
            </Link>
            <Link
              href="#recommender"
              className="transition-colors hover:text-primary"
            >
              AI Recommender
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild>
            <Link href="#products">Order Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
