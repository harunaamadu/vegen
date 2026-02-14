"use client";

import { useLocaleStore } from "@/lib/store/useLocaleStore";
import { Product } from "@/types/product";
import { motion } from "framer-motion";
import Link from "next/link";

const products: Product[] = [
  {
    id: 1,
    name: "Fresh Carrots",
    slug: "/products/vegetables/carrots",
    price: 2.99,
    weightUnit: "kg",
    icon: "🥕",
    coordinate: [0, -10, 0],
    dur: 4,
  },
  {
    id: 2,
    name: "Red Apples",
    slug: "/products/fruits/apples",
    price: 3.99,
    weightUnit: "kg",
    icon: "🍎",
    coordinate: [0, 10, 0],
    dur: 4.5,
    delay: 1,
  },
  {
    id: 3,
    name: "Broccoli",
    slug: "/products/vegetables/broccoli",
    price: 1.99,
    weightUnit: "ea",
    icon: "🥦",
    coordinate: [0, -10, 0],
    dur: 5,
    delay: 2,
  },
];

const HeroProductCard = () => {
  const currency = useLocaleStore((s) => s.currency);
  const convert = useLocaleStore((s) => s.convert);

  const symbols: Record<string, string> = {
    USD: "$",
    GBP: "£",
    EUR: "€",
    GHS: "₵",
  };

  return (
    <>
      {products.map((item) => {
        const price = convert(item.price).toFixed(2);

        return (
          <motion.div
            key={item.id}
            animate={{ y: item.coordinate }}
            transition={{
              duration: item.dur ?? 4,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: item.delay ?? 0,
            }}
            className={`absolute ${
              item.id === 1
                ? "top-10 right-10"
                : item.id === 2
                ? "bottom-14 right-1"
                : "top-50 -left-5"
            } bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-52`}
          >
            <Link href={item.slug} className="flex items-center gap-3 p-4">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-2xl">
                {item.icon}
              </div>

              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  {item.name}
                </div>

                <div className="text-sm text-green-600 dark:text-green-400">
                  {symbols[currency]} {price}/{item.weightUnit}
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </>
  );
};

export default HeroProductCard;
