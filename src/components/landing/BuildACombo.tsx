'use client';

import { useEffect, useState } from 'react';
import { products, type Promotion, type Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { PackagePlus, ShoppingCart, Plus, Minus, Tag} from 'lucide-react';
import Link from 'next/link';

export type ComboItem = (Product & {quantity: number; type: 'product'}) | (Promotion & {quantity: number; type: 'promotion'});

interface BuildAComboProps {
  cartItems: ComboItem[];
  setCartItems: React.Dispatch<React.SetStateAction<ComboItem[]>>;
}

const BuildACombo = ({cartItems, setCartItems}: BuildAComboProps) => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const calcularTotal = (items: ComboItem[]) => {
      const newTotal = items.reduce((sum, item) => {
        if(item.type === 'product' && item.price) {
          return sum + parseFloat(item.price.replace('$', '')) * item.quantity;
        }
        return sum;
      }, 0);
      setTotal(newTotal);
    };
    calcularTotal(cartItems);
  }, [cartItems]);

  const handleQuantityChange = (product: Product, quantity: number) => {
    const newQuantity = Math.max(0, quantity);
    let newCartItems = [...cartItems];
    const existingProductIndex = newCartItems.findIndex(p => p.id === product.id && p.type === 'product');

    if(newQuantity > 0) {
      if(existingProductIndex !== -1) {
        const existingItem = newCartItems[existingProductIndex];
        if(existingItem.type === 'product') {
          (newCartItems[existingProductIndex] as Product & {quantity: number}).quantity = newQuantity;
        }
      } else {
        newCartItems.push({...product, quantity: newQuantity, type: 'product'});
      }
    } else {
      if(existingProductIndex !== -1) {
        newCartItems.splice(existingProductIndex, 1);
      }
    }

    setCartItems(newCartItems);
  };

  const getProductQuantity = (productId: string) => {
    const item = cartItems.find(p => p.id === productId && p.type === 'product');
    return item ? item.quantity : 0;
  }

  const generateWhatsAppMessage = () => {
    const header = "¡Hola! Quiero hacer un pedido:\n\n";
    const productItems = cartItems.filter(item => item.type === 'product').map(item => `- ${item.name} (x${item.quantity})`).join('\n');
    const promoItems = cartItems.filter(item => item.type === 'promotion'). map(item => `- Oferta: ${item.title}`).join('\n');

    let message = header;
    if(productItems.length > 0) {
      message += "*Bocaditos:*\n" + productItems;
    }
    if(promoItems.length > 0){
      message += "\n\n*Promociones Aplicadas:*\n" + promoItems;
    }

    const footer = `\n\n*Total: $${total.toFixed(2)}*`;
    message += footer;
    return encodeURIComponent(message);
  }

  const whatsappNumber = "+593983558748"; // Reemplaza con tu número de WhatsApp
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${generateWhatsAppMessage()}`;

  return (
    <section id="combo-builder" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
      <div className="container grid items-start justify-center gap-8 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">
            Personalizable
          </div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">
            Arma tu Propio Combo
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
            Elige tus snacks y promociones favoritas para crear la combinación perfecta.
          </p>

          <Card className="bg-background/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Elige tus Snacks</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-72">
                <div className="space-y-4">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-2 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            width={40}
                            height={40}
                            className="rounded-md object-cover"
                        />
                        <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">{product.price}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleQuantityChange(product, getProductQuantity(product.id) - 1)}
                        >
                          <Minus className="h-4 w-4" />
                          <span className="sr-only">Disminuir cantidad</span>
                        </Button>
                        <Input
                          type="number"
                          className="w-14 h-8 text-center"
                          value={getProductQuantity(product.id)}
                          onChange={(e) => handleQuantityChange(product, parseInt(e.target.value) || 0)}
                          aria-label={`${product.name} quantity`}
                          min="0"
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleQuantityChange(product, getProductQuantity(product.id) + 1)}
                        >
                          <Plus className="h-4 w-4" />
                          <span className="sr-only">Aumentar cantidad</span>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
        
        <div className="flex items-center justify-center min-h-[400px] sticky top-24">
            <Card className="w-full max-w-md shadow-2xl bg-background/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                        <PackagePlus className="h-6 w-6"/>
                        Tu Combo
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {cartItems.length > 0 ? (
                        <ScrollArea className="h-48">
                            <ul className="space-y-2">
                                {cartItems.map(item => (
                                    <li key={`${item.type}-${item.id}`} className="grid grid-cols-[1fr,auto,auto] items-center text-sm gap-2">
                                        {item.type === 'product' ? (
                                            <>
                                                <span className="truncate">{item.name}</span>
                                                <span className="font-mono text-center">x{item.quantity} ({item.price})</span>
                                                <span className="font-mono text-right">${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="truncate flex items-center gap-2 col-span-2">
                                                    <Tag className="h-4 w-4 text-primary"/>
                                                    {item.title}
                                                </span>
                                                <span className="font-mono text-right text-primary">Oferta</span>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </ScrollArea>
                    ) : (
                        <div className="text-center text-muted-foreground py-10">
                            <p>Tus snacks y ofertas aparecerán aquí.</p>
                        </div>
                    )}
                    <Separator />
                    <div className="flex justify-between items-center text-xl font-bold">
                        <span>Total:</span>
                        <span className="font-mono text-primary">${total.toFixed(2)}</span>
                    </div>
                    <Button size="lg" className="w-full mt-4" disabled={cartItems.length === 0} asChild>
                        <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
                            <ShoppingCart className="mr-2"/>
                            Ordenar por WhatsApp
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );

};

export default BuildACombo;
