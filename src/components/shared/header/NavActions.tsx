"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, GitCompare, Heart, User } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import SearchPanel from "./SearchPanel";
import AuthenticationForm from "./AuthenticationForm";
import { DesktopCartPanel } from "../cart/DesktopCartPanel";
import { CartButton } from "../cart/CartButton";
import { MobileCartPanel } from "../cart/MobileCartPanel";
import { MobileCartButton } from "../cart/MobileCartButton";
import { eventBus } from "@/lib/events";

const actions = [
  { id: 1, icon: Search, label: "Search", type: "search" },
  { id: 2, icon: GitCompare, label: "Compare", type: "compare" },
  { id: 3, icon: Heart, label: "Favourite", type: "favourite" },
  { id: 4, icon: User, label: "Account", type: "account" },
];

const NavActions = () => {
  const isMobile = useIsMobile();
  const [activeSheet, setActiveSheet] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = eventBus.subscribe("open-cart", () => {
      setActiveSheet("cart");
    });
    return unsubscribe;
  }, []);

  const handleActionClick = useCallback((type: string) => {
    setActiveSheet(type);
  }, []);

  const handleSheetClose = useCallback((open: boolean) => {
    if (!open) setActiveSheet(null);
  }, []);

  const renderSheetContent = () => {
    if (!activeSheet) return null;

    switch (activeSheet) {
      case "search":
        return <SearchPanel />;
      case "compare":
        return (
          <>
            <SheetTitle>Compare Products</SheetTitle>
            <SheetDescription>
              View and compare selected products.
            </SheetDescription>
            <div className="py-4">Compare content here</div>
          </>
        );
      case "favourite":
        return (
          <>
            <SheetTitle>Wishlist</SheetTitle>
            <SheetDescription>Your saved favourite items.</SheetDescription>
            <div className="py-4">Wishlist content here</div>
          </>
        );
      case "account":
        return <AuthenticationForm onClose={() => setActiveSheet(null)} />;
      case "cart":
        // Return different cart panel based on device
        return isMobile ? (
          <MobileCartPanel onClose={() => setActiveSheet(null)} />
        ) : (
          <DesktopCartPanel onClose={() => setActiveSheet(null)} />
        );
      default:
        return null;
    }
  };

  const getSheetSide = () => {
    if (activeSheet === "cart") {
      return isMobile ? "bottom" : "right";
    }
    return "bottom";
  };

  const getSheetClassName = () => {
    if (activeSheet === "cart") {
      return isMobile ? "rounded-t-2xl h-[90vh] p-0" : "w-full sm:max-w-lg p-0";
    }
    return "rounded-t-2xl w-full max-w-lg mx-auto max-h-[80vh] h-auto p-0";
  };

  return (
    <>
      {/* Desktop Actions */}
      <div className="hidden md:flex items-center gap-2 md:gap-3">
        {actions.map(({ id, icon: Icon, label, type }) => (
          <Tooltip key={id}>
            <TooltipTrigger asChild>
              <button
                aria-label={label}
                onClick={() => handleActionClick(type)}
                className="relative p-2.5 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-primary/10 hover:text-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <Icon className="w-5 h-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">{label}</TooltipContent>
          </Tooltip>
        ))}
        <CartButton onClick={() => handleActionClick("cart")} />
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-background/80 backdrop-blur-xl border-t border-border shadow-2xl rounded-t-2xl px-3 pt-2 pb-3 z-50">
          <div className="grid grid-cols-5 gap-1">
            {actions.map(({ id, icon: Icon, label, type }) => {
              const isActive = activeSheet === type;
              return (
                <Button
                  key={id}
                  onClick={() => handleActionClick(type)}
                  variant="ghost"
                  className={`relative flex flex-col items-center justify-center gap-1 h-14 w-full rounded-xl transition-all duration-200 ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-indicator"
                      className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-primary"
                    />
                  )}
                  <Icon
                    className={`w-5 h-5 transition-transform duration-200 ${isActive ? "scale-110" : ""}`}
                  />
                  <span className="text-[10px] font-medium">{label}</span>
                </Button>
              );
            })}
            <MobileCartButton
              onClick={() => handleActionClick("cart")}
              isActive={activeSheet === "cart"}
            />
          </div>
        </div>
      )}

      {/* Sheet */}
      <Sheet open={!!activeSheet} onOpenChange={handleSheetClose}>
        <SheetContent
          side={getSheetSide()}
          className={getSheetClassName()}
          onInteractOutside={(e) => e.preventDefault()}
          showCloseButton={false}
        >
          {renderSheetContent()}
        </SheetContent>
      </Sheet>
    </>
  );
};

export default NavActions;
