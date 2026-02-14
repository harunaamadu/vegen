"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Clock } from "lucide-react";
import { Product } from "@/types/product";
import { useLocaleStore } from "@/lib/store/useLocaleStore";

interface AdvertCardProps {
  productId: number;
  products: Product[];
  expiresInDays?: number;
}

const AdvertCard = ({
  productId,
  products,
  expiresInDays = 7,
}: AdvertCardProps) => {
  const product = useMemo(
    () => products.find((p) => p.id === productId),
    [productId, products],
  );

  if (!product) return null;

  const expirationDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + expiresInDays);
    return date;
  }, [expiresInDays]);

  const daysLeft = Math.max(
    0,
    Math.ceil(
      (expirationDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
    ),
  );

  if (daysLeft <= 0) return null;

  // ✅ Hook must be inside component
  const currency = useLocaleStore((s) => s.currency);
  const convert = useLocaleStore((s) => s.convert);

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

  return (
    <div className="relative overflow-hidden rounded-3xl border bg-linear-to-br from-emerald-50 to-white dark:from-zinc-900 dark:to-zinc-950 p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm hover:shadow-lg transition">
      {/* Image */}
      <div className="relative w-40 h-40 shrink-0">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded-2xl"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 space-y-3">
        <p className="text-xs uppercase tracking-wide text-emerald-600 font-semibold">
          Limited Offer
        </p>

        <h3 className="text-xl font-bold">{product.name}</h3>

        <p className="text-sm text-muted-foreground">
          Fresh arrival in {product.category}
        </p>

        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-emerald-600">
            {symbols[currency]} {price}
          </span>

          {product.oldPrice && (
            <span className="text-sm line-through text-muted-foreground">
              {symbols[currency]} {oldPrice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm text-orange-600 font-medium">
          <Clock className="w-4 h-4" />
          {daysLeft} day{daysLeft > 1 && "s"} left
        </div>

        <Button className="mt-2 gap-2">
          <ShoppingCart className="w-4 h-4" />
          Shop Now
        </Button>
      </div>
    </div>
  );
};

export default AdvertCard;
