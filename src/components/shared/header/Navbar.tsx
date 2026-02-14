"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, MoreHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { NavlinkProps } from "@/types/header";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/category";
import { pageLinks } from "@/constants/pageDropDown";

/* ---------------- Navlinks ---------------- */
export const navlinks: NavlinkProps[] = [
  { id: 1, label: "Home", href: "/" },
  { id: 2, label: "Shop", href: "/shop" },
  {
    id: 3,
    label: "Categories",
    href: "/categories",
    dropDown: categories.map((c) => ({
      label: c.label,
      href: c.href,
    })),
  },
  { id: 4, label: "About", href: "/about" },
  { id: 5, label: "Services", href: "/services" },
  {
    id: 6,
    label: "Pages",
    href: "/pages",
    dropDown: pageLinks,
  },
];

/* ---------------- Desktop Item ---------------- */
const DesktopNavItem = ({ item }: { item: NavlinkProps }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  const [isOpen, setIsOpen] = useState(false);

  if (item.dropDown) {
    return (
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <button
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
              "hover:bg-primary/10 hover:text-primary",
              isActive
                ? "text-primary bg-primary/10"
                : "text-gray-700 dark:text-gray-200"
            )}
          >
            <span className="capitalize">{item.label}</span>
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56 p-2 mt-2 rounded-xl shadow-lg">
          <DropdownMenuLabel className="text-xs capitalize">
            {item.label}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />

          {item.dropDown.map((subItem) => (
            <DropdownMenuItem key={subItem.href} asChild>
              <Link
                href={subItem.href}
                className="px-2 py-1.5 text-sm capitalize"
              >
                {subItem.label}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "px-3 py-2 text-sm font-medium transition-all duration-200",
        "hover:bg-primary/10 hover:text-primary",
        isActive
          ? "text-primary bg-primary/6 border-b border-secondary"
          : "text-gray-700 dark:text-gray-200"
      )}
    >
      <span className="capitalize">{item.label}</span>
    </Link>
  );
};

/* ---------------- More Dropdown ---------------- */
const MoreDropdown = ({ items }: { items: NavlinkProps[] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg">
          <MoreHorizontal className="w-4 h-4" />
          More
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56 p-2 mt-2 rounded-xl shadow-lg">
        {items.map((item) =>
          item.dropDown ? (
            <DropdownMenuSub key={item.id}>
              <DropdownMenuSubTrigger className="capitalize">
                {item.label}
              </DropdownMenuSubTrigger>

              <DropdownMenuPortal>
                <DropdownMenuSubContent className="w-56 p-2">
                  {item.dropDown.map((subItem) => (
                    <DropdownMenuItem key={subItem.href} asChild>
                      <Link href={subItem.href} className="capitalize">
                        {subItem.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          ) : (
            <DropdownMenuItem key={item.id} asChild>
              <Link href={item.href} className="capitalize">
                {item.label}
              </Link>
            </DropdownMenuItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

/* ---------------- Mobile Menu ---------------- */
export const MobileMenu = ({ items }: { items: NavlinkProps[] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2"
      >
        <Menu className="w-5 h-5" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/20 z-40"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white dark:bg-gray-950 z-50 p-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
            >
              <nav className="space-y-3">
                {items.map((item) => (
                  <div key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block capitalize py-2"
                    >
                      {item.label}
                    </Link>
                  </div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

/* ---------------- Main Navbar ---------------- */
const Navbar = () => {
  const navRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLDataListElement | null)[]>([]);
  const [hiddenItems, setHiddenItems] = useState<NavlinkProps[]>([]);

  useEffect(() => {
    const checkOverflow = () => {
      if (!navRef.current) return;

      const containerWidth = navRef.current.offsetWidth;
      const moreBtnSpace = 100;

      let usedWidth = 0;
      const hidden: NavlinkProps[] = [];

      itemRefs.current.forEach((el, index) => {
        if (!el) return;

        const w = el.offsetWidth;

        if (usedWidth + w > containerWidth - moreBtnSpace) {
          hidden.push(navlinks[index]);
        } else {
          usedWidth += w;
        }
      });

      setHiddenItems(hidden);
    };

    const t = setTimeout(checkOverflow, 60);
    window.addEventListener("resize", checkOverflow);

    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", checkOverflow);
    };
  }, []);

  return (
    <div className="flex items-center justify-between w-full">
      {/* Desktop */}
      <ul ref={navRef} className="hidden md:flex items-center gap-1">
        {navlinks.map((item, i) => {
          const isHidden = hiddenItems.some((h) => h.id === item.id);

          return (
            <li
              key={item.id}
              ref={(el) => (itemRefs.current[i] = el)}
              className={isHidden ? "hidden" : ""}
            >
              <DesktopNavItem item={item} />
            </li>
          );
        })}

        {hiddenItems.length > 0 && <MoreDropdown items={hiddenItems} />}
      </ul>
    </div>
  );
};

export default Navbar;
