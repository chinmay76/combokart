
'use client';

import { useCart } from "@/context/CartProvider";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();
    return (
        <Button size="lg" onClick={() => addToCart(product)} className="w-full sm:w-auto">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
        </Button>
    )
}
