"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cartStore";
import { motion } from "framer-motion";

interface MobileCartButtonProps {
  onClick: () => void;
  isActive: boolean;
}

export const MobileCartButton = ({ onClick, isActive }: MobileCartButtonProps) => {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <Button
      onClick={onClick}
      variant="ghost"
      className={`
        relative flex flex-col items-center justify-center
        gap-1 h-14 w-full rounded-xl
        transition-all duration-200
        ${
          isActive
            ? "text-primary bg-primary/5"
            : "text-muted-foreground hover:text-primary hover:bg-primary/5"
        }
      `}
    >
      {/* Active Indicator Dot */}
      {isActive && (
        <motion.span
          layoutId="mobile-cart-indicator"
          className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-primary"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}

      {/* Cart Icon with Badge */}
      <div className="relative">
        <ShoppingCart
          className={`
            w-5 h-5 transition-all duration-200
            ${isActive ? "scale-110" : "scale-100"}
          `}
        />
        
        {/* Item Count Badge */}
        {totalItems > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="
              absolute -top-2 -right-2
              bg-primary text-white
              text-[10px] font-medium
              min-w-4.5 h-4.5
              flex items-center justify-center
              rounded-full
              px-1
              shadow-lg
            "
          >
            {totalItems > 99 ? "99+" : totalItems}
          </motion.span>
        )}
      </div>

      {/* Label */}
      <span className="text-[10px] font-medium">Cart</span>

      {/* Ripple Effect on Click (optional) */}
      {isActive && (
        <span className="absolute inset-0 rounded-xl bg-primary/5 animate-in fade-in duration-200" />
      )}
    </Button>
  );
};