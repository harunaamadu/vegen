"use client";

import Image from "next/image";
import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/types/product";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useLocaleStore } from "@/lib/store/useLocaleStore";

import { toast } from "sonner";
import { useCartStore } from "@/lib/store/cartStore";
import { useState } from "react";
import { eventBus } from "@/lib/events";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact";
}

export const ProductCard = ({
  product,
  variant = "default",
}: ProductCardProps) => {
  // ✅ Hook must be inside component
  const currency = useLocaleStore((s) => s.currency);
  const convert = useLocaleStore((s) => s.convert);

  const addItem = useCartStore((state) => state.addItem);
  const isInCart = useCartStore((state) => state.isInCart(product.id));

  const symbols: Record<string, string> = {
    USD: "$",
    GBP: "£",
    EUR: "€",
    GHS: "₵",
  };

  const price = convert(product.price).toFixed(2);
  const oldPrice = product.oldPrice
    ? convert(product.oldPrice).toFixed(2)
    : null;
  const [activeSheet, setActiveSheet] = useState<string | null>(null);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation if inside Link
    e.stopPropagation();

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });

    toast.success(`${product.name} added to cart!`, {
      action: {
        label: "View Cart",
        onClick: () => eventBus.emit("open-cart"),
      },
    });
  };

  return (
    <Card className="group relative rounded-2xl border py-0 bg-white dark:bg-zinc-900 overflow-hidden transition hover:shadow-xl">
      {/* Badge */}
      {product.isNew && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white pointer-events-none">
          New
        </span>
      )}

      {/* Image */}
      <Link
        href={product.slug}
        className="relative block w-full aspect-square bg-zinc-100 dark:bg-zinc-800"
      >
        {product.image && product.hoverImage && (
          <>
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-opacity duration-300 group-hover:opacity-0"
            />
            <Image
              src={product.hoverImage}
              alt={product.name}
              fill
              className="object-cover absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </>
        )}
      </Link>

      {/* Content */}
      <CardContent
        className={variant === "compact" ? "p-3 space-y-1" : "p-4 space-y-2"}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {product.category}
        </p>

        <Link
          href={product.slug}
          className="font-semibold text-base leading-tight"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-emerald-600">
              {symbols[currency]} {price}
            </span>

            {product.oldPrice && (
              <span className="text-sm line-through text-muted-foreground">
                {symbols[currency]} {oldPrice}
              </span>
            )}
          </div>

          {product.weight && (
            <div className="text-xs text-green-600 dark:text-green-400">
              Price / {product.weight}
              {product.weightUnit}
            </div>
          )}
        </div>

        {variant === "default" && (
          <CardFooter className="w-full p-0 pt-3">
            <div className="flex gap-2 w-full">
              <Button
                onClick={handleAddToCart}
                size="sm"
                variant={isInCart ? "secondary" : "default"}
                className="flex items-center gap-1 flex-auto"
              >
                <ShoppingCart className="w-4 h-4" />
                {isInCart ? "Added" : "Add"}
              </Button>

              <Button size="icon" variant="outline">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </CardFooter>
        )}
      </CardContent>
    </Card>
  );
};
