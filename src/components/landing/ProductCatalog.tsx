'use client';

import { useState, useEffect } from 'react';
import { products, type Product } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '../ui/badge';

const ProductCard = ({ product }: { product: Product }) => {
    return (
        <Card className="w-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <CardHeader className="p-0">
                <div className="relative aspect-video w-full">
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover"
                        data-ai-hint={product.imageHint}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                </div>
            </CardHeader>
            <CardContent className="p-4">
                <CardTitle className="text-lg font-headline">{product.name}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1 h-10">{product.description}</p>
                <div className="flex justify-between items-center mt-4">
                    <p className="text-lg font-semibold text-primary">{product.price}</p>
                    <div className="flex flex-wrap gap-1 justify-end">
                        {product.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="capitalize text-xs">{tag}</Badge>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
}

const ProductCatalog = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebounce(searchQuery, 300);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

    useEffect(() => {
        const lowercasedQuery = debouncedSearchQuery.toLowerCase();
        const filtered = products.filter(
            (product) =>
                product.name.toLowerCase().includes(lowercasedQuery) ||
                product.description.toLowerCase().includes(lowercasedQuery) ||
                product.tags.some(tag => tag.includes(lowercasedQuery))
        );
        setFilteredProducts(filtered);
    }, [debouncedSearchQuery]);


    return (
        <section id="products" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Our Snack Collection</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Browse our curated selection of high-quality sweet and savory snacks.
                        </p>
                    </div>
                </div>

                <div className="mx-auto max-w-xl my-8">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            type="search"
                            aria-label="Search for snacks"
                            placeholder="Search by name, tag, or description..."
                            className="w-full rounded-full pl-12 py-6 text-base"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 pt-12 animate-in fade-in-50">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-muted-foreground py-16">No snacks found matching your search. Try another keyword!</p>
                    )}
                </div>
            </div>
        </section>
    )
}

export default ProductCatalog;
