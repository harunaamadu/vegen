"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { categories } from "@/lib/category";

export default function CarouselSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full max-w-[92%] mx-auto py-8 select-none"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      opts={{
        align: "start",
        loop: true,
      }}
    >
      <CarouselContent>
        {categories.map((category) => (
          <CarouselItem
            key={category.id}
            className="basis-1/2 sm:basis-1/4 md:basis-1/5 lg:basis-1/7"
          >
            <Link href={category.href} className="p-1 block">
              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl group">
                <CardContent className="flex flex-col items-center justify-center gap-3 p-4 aspect-square">
                  <div
                    style={{ backgroundColor: category.bgColor }}
                    className="w-16 h-16 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  >
                    <Image
                      src={category.icon}
                      alt={category.label}
                      width={44}
                      height={44}
                      className="object-contain rounded"
                    />
                  </div>

                  <span className="text-xs font-medium line-clamp-1 text-gray-800 dark:text-gray-200 text-center">
                    {category.label}
                  </span>
                </CardContent>
              </Card>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="hidden lg:flex" />
      <CarouselNext className="hidden lg:flex" />
    </Carousel>
  );
}
