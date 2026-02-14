"use client";

import { ShoppingCart } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useCartStore } from "@/lib/store/cartStore";

interface CartButtonProps {
  onClick: () => void;
}

export const CartButton = ({ onClick }: CartButtonProps) => {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          aria-label="Cart"
          onClick={onClick}
          className="
            relative p-2.5 rounded-xl
            text-gray-700 dark:text-gray-200
            hover:bg-primary/10 hover:text-primary
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-primary/20
          "
        >
          <ShoppingCart className="w-5 h-5" />
          {totalItems > 0 && (
            <span suppressHydrationWarning className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 flex items-center justify-center rounded-full animate-in zoom-in">
              {totalItems}
            </span>
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        Cart {totalItems > 0 && `(${totalItems} items)`}
      </TooltipContent>
    </Tooltip>
  );
};