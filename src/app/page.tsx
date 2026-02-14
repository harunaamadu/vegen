import CarouselSection from "@/components/layout/category/Carousel";
import Hero from "@/components/layout/hero/Hero";
import NewArrivals, { products } from "@/components/layout/product/NewArrivals";
import AdvertSection from "@/components/shared/product/AdvertSection";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto min-h-screen flex flex-col items-center justify-center">
      <Hero />
      <CarouselSection />
      <NewArrivals/>
      <AdvertSection products={products} />
    </main>
  );
}
