"use client"

import AdvertCard from "./AdvertCard"
import { Product } from "@/types/product"

interface AdvertItem {
  productId: number
  expiresInDays: number
}

interface AdvertSectionProps {
  products: Product[]
}

const adverts: AdvertItem[] = [
  { productId: 1, expiresInDays: 5 },
  { productId: 3, expiresInDays: 2 },
  { productId: 6, expiresInDays: 10 },
]

const AdvertSection = ({ products }: AdvertSectionProps) => {
  return (
    <section className="p-4 py-12 space-y-6 w-full">
      <div>
        <h2 className="text-2xl font-bold">Special Offers</h2>
        <p className="text-sm text-muted-foreground">
          Limited-time deals on selected products
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {adverts.map((ad, index) => (
          <AdvertCard
            key={index}
            productId={ad.productId}
            products={products}
            expiresInDays={ad.expiresInDays}
          />
        ))}
      </div>
    </section>
  )
}

export default AdvertSection
