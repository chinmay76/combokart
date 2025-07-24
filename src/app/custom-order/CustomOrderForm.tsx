
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BOX_STYLES, BOX_ITEMS, getBoxItemCategories } from '@/lib/box-items';
import type { BoxStyle, BoxItem } from '@/lib/types';
import { useCart } from '@/context/CartProvider';
import { CheckCircle, PackagePlus, ShoppingCart, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function BoxBuilder() {
    const [selectedBox, setSelectedBox] = useState<BoxStyle>(BOX_STYLES[0]);
    const [selectedItems, setSelectedItems] = useState<BoxItem[]>([]);
    const { addToCart } = useCart();
    const { toast } = useToast();
    const itemCategories = getBoxItemCategories();

    const totalPrice = selectedBox.price + selectedItems.reduce((sum, item) => sum + item.price, 0);
    const MAX_ITEMS = 6;

    const handleToggleItem = (item: BoxItem) => {
        setSelectedItems(prev => {
            const isSelected = prev.find(i => i.id === item.id);
            if (isSelected) {
                return prev.filter(i => i.id !== item.id);
            } else {
                if (prev.length >= MAX_ITEMS) {
                    toast({
                        title: `You can add up to ${MAX_ITEMS} items.`,
                        variant: 'destructive',
                    });
                    return prev;
                }
                return [...prev, item];
            }
        });
    };

    const handleAddToCart = () => {
        if (selectedItems.length === 0) {
            toast({ title: "Your box is empty!", description: "Please add at least one item to your box.", variant: "destructive" });
            return;
        }

        const customProduct = {
            id: `custom-${Date.now()}`,
            name: `Custom "${selectedBox.name}"`,
            slug: `custom-box-${Date.now()}`,
            price: totalPrice,
            images: [selectedBox.image, ...selectedItems.map(i => i.image)],
            description: 'A custom-built gift box.',
            whatsInside: [selectedBox.name, ...selectedItems.map(i => i.name)],
            isCustom: true,
            // Add other required Product fields with default/placeholder values
            sku: 'CUSTOM-001',
            stock: 1,
            minStock: 1,
            costPrice: totalPrice * 0.6, // Dummy cost price
            category: 'Gifting' as const,
            deliveryTime: '2-4 days in Mumbai'
        };

        addToCart(customProduct, 1);
        toast({
            title: "Custom Box Added!",
            description: "Your unique creation is now in your cart.",
        });
        // Reset for next creation
        setSelectedItems([]);
    };

    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Left Side: Item Selection */}
            <div className="md:col-span-2">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>1. Choose Your Items</CardTitle>
                        <CardDescription>Select up to {MAX_ITEMS} goodies to add to your box.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue={itemCategories[0]}>
                            <TabsList>
                                {itemCategories.map(cat => <TabsTrigger key={cat} value={cat}>{cat}</TabsTrigger>)}
                            </TabsList>
                            {itemCategories.map(cat => (
                                <TabsContent key={cat} value={cat}>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                        {BOX_ITEMS.filter(item => item.category === cat).map(item => {
                                            const isSelected = !!selectedItems.find(i => i.id === item.id);
                                            return (
                                                <Card
                                                    key={item.id}
                                                    onClick={() => handleToggleItem(item)}
                                                    className={cn(
                                                        "cursor-pointer transition-all hover:scale-105",
                                                        isSelected && "ring-2 ring-primary border-primary"
                                                    )}
                                                >
                                                    <div className="relative">
                                                        <Image src={item.image} alt={item.name} width={150} height={150} className="rounded-t-lg object-cover aspect-square" data-ai-hint={item.aiHint} />
                                                        {isSelected && (
                                                            <div className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-1">
                                                                <CheckCircle className="h-4 w-4" />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="p-2 text-center">
                                                        <p className="text-sm font-medium truncate">{item.name}</p>
                                                        <p className="text-xs text-muted-foreground">₹{item.price}</p>
                                                    </div>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </TabsContent>
                            ))}
                        </Tabs>
                    </CardContent>
                </Card>
            </div>

            {/* Right Side: Box Preview and Summary */}
            <div className="md:col-span-1">
                <Card className="sticky top-24 shadow-lg">
                    <CardHeader>
                        <CardTitle>2. Design Your Box</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Box Style Selector */}
                        <div>
                             <h3 className="text-sm font-semibold mb-2 text-muted-foreground">BOX STYLE</h3>
                            <div className="grid grid-cols-2 gap-2">
                               {BOX_STYLES.map(style => (
                                    <div key={style.id} onClick={() => setSelectedBox(style)} className={cn("cursor-pointer rounded-lg border p-2 text-center hover:border-primary", selectedBox.id === style.id && "ring-2 ring-primary border-primary")}>
                                        <Image src={style.image} alt={style.name} width={100} height={100} className="rounded-md object-cover mx-auto aspect-square" data-ai-hint={style.aiHint} />
                                        <p className="text-xs mt-1 font-medium">{style.name}</p>
                                        <p className="text-xs text-muted-foreground">+ ₹{style.price}</p>
                                    </div>
                               ))}
                            </div>
                        </div>

                        {/* Selected Items */}
                         <div>
                            <h3 className="text-sm font-semibold mb-2 text-muted-foreground">WHAT'S INSIDE ({selectedItems.length}/{MAX_ITEMS})</h3>
                            <ScrollArea className="h-48 w-full">
                                <div className="space-y-2 pr-4">
                                {selectedItems.length > 0 ? (
                                    selectedItems.map(item => (
                                        <div key={item.id} className="flex items-center justify-between text-sm bg-secondary/50 p-2 rounded-md">
                                            <span>{item.name}</span>
                                            <div className="flex items-center gap-2">
                                                <span>₹{item.price}</span>
                                                <Trash2 onClick={() => handleToggleItem(item)} className="h-4 w-4 cursor-pointer text-destructive hover:scale-125 transition-transform" />
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center text-muted-foreground py-10">
                                        <PackagePlus className="mx-auto h-8 w-8" />
                                        <p>Add items from the left!</p>
                                    </div>
                                )}
                                </div>
                                <ScrollBar orientation="vertical" />
                            </ScrollArea>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                         <div className="w-full flex justify-between items-baseline text-xl font-bold border-t pt-4">
                            <span>Total Price:</span>
                            <span className="text-3xl text-primary">₹{totalPrice}</span>
                        </div>
                        <Button size="lg" className="w-full" onClick={handleAddToCart} disabled={selectedItems.length === 0}>
                            <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
