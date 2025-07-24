

'use client';

import { useCart } from '@/context/CartProvider';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, deliveryFee, grandTotal, cartCount } = useCart();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <h1 className="text-3xl font-bold font-headline mb-8">Your Cart</h1>
      {cartItems.length === 0 ? (
        <Card className="text-center py-20">
            <CardContent>
                <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
                <h2 className="mt-4 text-2xl font-semibold">Your cart is empty</h2>
                <p className="mt-2 text-muted-foreground">Looks like you haven't added any kits yet.</p>
                <Button asChild className="mt-6">
                    <Link href="/shop">Start Shopping</Link>
                </Button>
            </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cartItems.map(item => (
                <Card key={item.product.id} className="flex flex-col sm:flex-row gap-4 p-4">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    width={100}
                    height={100}
                    className="rounded-md object-cover h-24 w-24"
                    data-ai-hint={item.product.aiHint}
                  />
                  <div className="flex-grow">
                     {item.product.isCustom ? (
                        <span className="font-semibold">{item.product.name}</span>
                    ) : (
                        <Link href={`/shop/${item.product.slug}`} className="font-semibold hover:text-primary">{item.product.name}</Link>
                    )}
                    <p className="text-muted-foreground">₹{item.product.price}</p>
                    {item.product.isCustom && (
                        <Accordion type="single" collapsible className="w-full mt-2">
                          <AccordionItem value="item-1">
                            <AccordionTrigger className="text-sm py-1">View items</AccordionTrigger>
                            <AccordionContent>
                              <ul className="list-disc list-inside text-xs text-muted-foreground pl-2">
                                {item.product.whatsInside?.map((detail, idx) => <li key={idx}>{detail}</li>)}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => updateQuantity(item.product.id, item.quantity - 1)} disabled={item.product.isCustom}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 0)}
                      className="w-16 text-center"
                      readOnly={item.product.isCustom}
                    />
                    <Button variant="outline" size="icon" onClick={() => updateQuantity(item.product.id, item.quantity + 1)} disabled={item.product.isCustom}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="font-semibold">
                    ₹{item.product.price * item.quantity}
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)}>
                    <Trash2 className="h-5 w-5 text-destructive" />
                  </Button>
                </Card>
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <Card className="sticky top-24 shadow-lg">
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between">
                        <span>Subtotal ({cartCount} items)</span>
                        <span>₹{totalPrice.toFixed(2)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span>{deliveryFee > 0 ? `₹${deliveryFee.toFixed(2)}` : 'Free'}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-4">
                        <span>Total</span>
                        <span>₹{grandTotal.toFixed(2)}</span>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button asChild size="lg" className="w-full">
                        <Link href="/checkout">Proceed to Checkout</Link>
                    </Button>
                </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
