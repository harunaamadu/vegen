"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Leaf,
  ShoppingCart,
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
  Vegan,
} from "lucide-react";
import { GradientText } from "../../ui/gradient-text";
import HeroProductCard from "./HeroProductCard";
import { FeatureItem, FloatingItem, StatItem } from "@/types/header";

const floatingItems: FloatingItem[] = [
  {
    id: 1,
    emoji: "🥕",
    bg: "bg-orange-200",
    darkBg: "dark:bg-orange-800/50",
    rotate: "rotate-12",
  },
  {
    id: 2,
    emoji: "🍎",
    bg: "bg-red-200",
    darkBg: "dark:bg-red-800/50",
    rotate: "-rotate-12",
  },
  {
    id: 3,
    emoji: "🥬",
    bg: "bg-green-200",
    darkBg: "dark:bg-green-800/50",
    rotate: "-rotate-12",
  },
  {
    id: 4,
    emoji: "🍌",
    bg: "bg-yellow-200",
    darkBg: "dark:bg-yellow-800/50",
    rotate: "rotate-12",
  },
];

const stats: StatItem[] = [
  {
    id: 1,
    value: "50+",
    label: "Farm Partners",
  },
  {
    id: 2,
    value: "100+",
    label: "Products",
  },
  {
    id: 3,
    value: "24h",
    label: "Delivery",
  },
];

const features: FeatureItem[] = [
  {
    id: 1,
    label: "Free Delivery",
    icon: Truck,
  },
  {
    id: 2,
    label: "100% Organic",
    icon: ShieldCheck,
  },
  {
    id: 3,
    label: "Farm Fresh",
    icon: Leaf,
  },
];


const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-green-50 via-white to-orange-50 dark:from-green-950/20 dark:via-gray-950 dark:to-orange-950/20">
      {/* Animated background patterns */}
      <div className="absolute inset-0">
        {/* Floating organic shapes */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 w-32 h-32 bg-green-200/30 dark:bg-green-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-orange-200/30 dark:bg-orange-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-1/2 left-1/4 w-64 h-64 bg-yellow-200/20 dark:bg-yellow-500/5 rounded-full blur-3xl"
        />
      </div>

      {/* Floating vegetables/fruits SVGs */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Carrot */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
          className="absolute top-1/4 right-[35%] w-12 h-12 text-orange-500/30 dark:text-orange-400/20"
        >
          <svg viewBox="0 0 32 32" fill="currentColor">
            <path d="M16 4L20 8L16 12L12 8L16 4Z" />
            <path d="M20 8L24 12L20 16L16 12L20 8Z" />
            <path d="M12 8L16 12L12 16L8 12L12 8Z" />
            <path d="M16 12L20 16L16 20L12 16L16 12Z" />
            <path d="M16 20L18 22L16 28L14 22L16 20Z" />
          </svg>
        </motion.div>

        {/* Apple */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1.2 }}
          className="absolute bottom-1/3 left-[12%] w-14 h-14 text-red-400/30 dark:text-red-400/20"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C10.5 2 9 3 8.5 4.5C8 6 9 8 12 8C15 8 16 6 15.5 4.5C15 3 13.5 2 12 2Z" />
            <path d="M18 10C18 7.5 16 5.5 12 5.5C8 5.5 6 7.5 6 10C6 14 8 19 12 19C16 19 18 14 18 10Z" />
          </svg>
        </motion.div>

        {/* Leaf */}
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, delay: 0.8 }}
          className="absolute bottom-1/4 right-[20%] w-10 h-10 text-green-500/30 dark:text-green-400/20"
        >
          <Leaf className="w-full h-full" />
        </motion.div>

        {/* Strawberry */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, delay: 1.5 }}
          className="absolute top-[36%] left-[18%] w-12 h-12 text-red-500/30 dark:text-red-500/20"
        >
          <Vegan />
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Left Content - Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start space-y-6 lg:space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-medium"
            >
              <Sparkles className="w-4 h-4" />
              <span>Fresh from Farm to Table</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading leading-tight"
            >
              <span className="text-gray-900 dark:text-white">Fresh </span>
              <GradientText from="from-secondary" to="to-green-500">
                Vegetables
              </GradientText>
              <span className="text-gray-900 dark:text-white"> &amp; </span>
              <GradientText from="from-primary" to="to-red-500">
                Fruits
              </GradientText>
              <span className="text-gray-900 dark:text-white">
                {" "}
                Delivered Daily
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-lg font-light"
            >
              Experience the taste of nature's finest produce, harvested at peak
              ripeness and delivered to your doorstep within hours.
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full py-4"
            >
              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.id} className="flex items-center gap-2">
                    <div className="p-1.5 rounded-full bg-green-100 dark:bg-green-900/30">
                      <Icon className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>

                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 w-full pt-4"
            >
              <Link
                href="/shop"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-linear-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <ShoppingCart className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Shop Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-full border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Leaf className="w-5 h-5 mr-2" />
                How It Works
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex items-center gap-6 pt-8"
            >
              {stats.map((item, index) => (
                <div key={item.id} className="flex items-center gap-6">
                  <div className="text-left">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {item.value}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {item.label}
                    </div>
                  </div>

                  {/* Divider (except last item) */}
                  {index !== stats.length - 1 && (
                    <div className="w-px h-10 bg-gray-200 dark:bg-gray-700" />
                  )}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Image/Visual Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-150">
              {/* Main circular background */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 aspect-square rounded-full border-2 border-dashed border-green-300/50 dark:border-green-500/30"
              />

              {/* Inner rotating ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 aspect-square rounded-full border border-green-200/50 dark:border-green-400/20"
              />

              {/* Center image - Farm Fresh Showcase */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-87.5 aspect-square rounded-full bg-linear-to-br from-green-100 to-orange-100 dark:from-green-900/30 dark:to-orange-900/30 overflow-hidden shadow-2xl">
                <div className="relative w-full h-full">
                  {/* Replace with your actual image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-4 p-8">
                      {floatingItems.map((item) => (
                        <div
                          key={item.id}
                          className={`
                            w-20 h-20 
                            ${item.bg} ${item.darkBg} 
                            rounded-2xl 
                            ${item.rotate}
                            flex items-center justify-center
                            transition-transform duration-300 hover:scale-110
                          `}
                        >
                          <span className="text-4xl">{item.emoji}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating product cards */}
              <HeroProductCard />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <div className="w-6 h-10 rounded-full border-2 border-gray-300 dark:border-gray-600 flex justify-center">
            <div className="w-1 h-3 bg-green-500 rounded-full mt-2" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
