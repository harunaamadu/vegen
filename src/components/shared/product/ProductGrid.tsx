"use client"

import { cn } from "@/lib/utils"
import { Product } from "@/types/product"
import { ProductCard } from "./ProductCard"

interface ProductGridProps {
  products: Product[]
  variant?: "default" | "compact"
  columns?: "auto" | "4" | "5"
}

export const ProductGrid = ({
  products,
  variant = "default",
  columns = "auto",
}: ProductGridProps) => {
  return (
    <div
      className={cn(
        "grid gap-6",
        columns === "auto" && "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
        columns === "4" && "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
        columns === "5" && "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
      )}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          variant={variant}
        />
      ))}
    </div>
  )
}
