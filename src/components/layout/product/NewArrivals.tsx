"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Product } from "@/types/product"
import { ProductGrid } from "@/components/shared/product/ProductGrid"
import { slugify } from "@/lib/utils"

export const products: Product[] = [
  {
    id: 1,
    name: "Organic Avocados",
    slug: slugify("Organic Avocados"), // or manually: "organic-avocados"
    category: "Fruits",
    price: 24,
    oldPrice: 30,
    weight: 0.8,
    weightUnit: 'kg',
    image: "/products/avocado.png",
    hoverImage: "/products/avocado-2.png",
    isNew: true,
  },
  {
    id: 2,
    name: "Fresh Bell Peppers",
    slug: slugify("Fresh Bell Peppers"), // or manually: "fresh-bell-peppers"
    category: "Vegetables",
    price: 18,
    image: "/images/products/pepper.jpg",
    hoverImage: "/images/products/pepper-2.jpg",
    isNew: true,
  },
  {
    id: 3,
    name: "Almond Vegan Milk",
    slug: slugify("Almond Vegan Milk"), // or manually: "almond-vegan-milk"
    category: "Vegan Milk",
    price: 15,
    oldPrice: 19,
    image: "/images/products/almond-milk.jpg",
    hoverImage: "/images/products/almond-milk-2.jpg",
  },
  {
    id: 4,
    name: "Organic Turmeric",
    slug: slugify("Organic Turmeric"), // or manually: "organic-turmeric"
    category: "Spices",
    price: 12,
    image: "/images/products/turmeric.jpg",
    hoverImage: "/images/products/turmeric-2.jpg",
    isNew: true,
  },
  {
    id: 5,
    name: "Tofu Plant Protein",
    slug: slugify("Tofu Plant Protein"), // or manually: "tofu-plant-protein"
    category: "Vegan Meat",
    price: 22,
    image: "/images/products/tofu.jpg",
    hoverImage: "/images/products/tofu-2.jpg",
  },
  {
    id: 6,
    name: "Medicinal Herbs Mix",
    slug: slugify("Medicinal Herbs Mix"), // or manually: "medicinal-herbs-mix"
    category: "Medicinal Plants",
    price: 16,
    image: "/images/products/herbs.jpg",
    hoverImage: "/images/products/herbs-2.jpg",
    isNew: true,
  },
];

const NewArrivals = () => {
  return (
    <section className="w-full p-4 py-12">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">New Arrivals</h2>
          <p className="text-sm text-muted-foreground">
            Fresh picks just added to the store
          </p>
        </div>

        <Button variant="outline">View All</Button>
      </div>

      {/* Grid */}
      <ProductGrid products={products} variant="default" columns="auto" />
    </section>
  )
}

export default NewArrivals
