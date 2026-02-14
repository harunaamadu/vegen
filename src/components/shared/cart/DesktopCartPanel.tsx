"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, History, Trash2, Plus, Minus, X } from "lucide-react";
import { SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useCartStore, CartItem } from "@/lib/store/cartStore";
import { useState } from "react";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import { formatOrderDate } from "@/constants/orders";
import { mockOrderHistory } from "@/data/fakeData";
import { OrderHistoryItem } from "@/components/orders/OrderHistoryItem";

interface DesktopCartPanelProps {
  onClose?: () => void;
}

export const DesktopCartPanel = ({ onClose }: DesktopCartPanelProps) => {
  const [activeTab, setActiveTab] = useState("cart");
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } =
    useCartStore();
  const totalPrice = getTotalPrice();

  const CartItemComponent = ({ item }: { item: CartItem }) => (
    <div className="flex gap-4 py-4 border-b last:border-0">
      <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1">
        <div className="flex justify-between">
          <Link
            href={`/product/${item.id}`}
            className="hover:text-primary font-medium"
          >
            {item.name}
          </Link>
          <button
            onClick={() => removeItem(item.id)}
            className="text-gray-400 hover:text-red-500"
            aria-label="Remove item"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-1">GH₵{item.price} each</p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border rounded-lg">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg disabled:opacity-50"
              disabled={item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-10 text-center text-sm">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
          <span className="font-semibold">GH₵{item.price * item.quantity}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b">
        <div>
          <SheetTitle className="text-xl font-semibold">
            Shopping Cart
          </SheetTitle>
          <SheetDescription className="text-sm text-gray-500 mt-1">
            {items.length} {items.length === 1 ? "item" : "items"} in your cart
          </SheetDescription>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            aria-label="Close panel"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="cart"
        value={activeTab}
        onValueChange={setActiveTab}
        className="flex-1 flex flex-col overflow-y-scroll!"
      >
        <div className="px-6 pt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="cart" className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Cart ({items.length})
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              History ({mockOrderHistory.length})
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Cart Tab */}
        <TabsContent value="cart" className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500">Your cart is empty</p>
              <Button
                variant="link"
                className="mt-2 text-primary"
                onClick={onClose}
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="divide-y">
              {items.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}

              <div className="flex justify-end py-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear Cart
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="flex-1 h-full px-6">
          {mockOrderHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <History className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500">No order history yet</p>
              <Button
                variant="link"
                className="mt-2 text-primary"
                onClick={onClose}
              >
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-3 py-2 h-full">
              {mockOrderHistory.map((order) => (
                <OrderHistoryItem
                  key={order.id}
                  order={order}
                  onViewDetails={(id) => console.log("View order:", id)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Footer */}
      {activeTab === "cart" && items.length > 0 && (
        <div className="border-t px-6 py-4 bg-white dark:bg-gray-900">
          <div className="flex justify-between items-center mb-4">
            <span className="font-medium">Subtotal</span>
            <span className="text-xl font-bold text-primary">
              GH₵{totalPrice.toFixed(2)}
            </span>
          </div>

          <Button
            className="w-full bg-primary hover:bg-primary-dark text-white h-12 text-base font-medium"
            onClick={() => {
              // Handle checkout
              console.log("Proceed to checkout");
            }}
          >
            Proceed to Checkout
          </Button>

          <p className="text-xs text-center text-gray-500 mt-3">
            Shipping and taxes calculated at checkout
          </p>
        </div>
      )}
    </div>
  );
};
