"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  History,
  Trash2,
  Plus,
  Minus,
  ChevronLeft,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useCartStore, CartItem } from "@/lib/store/cartStore";
import { useState } from "react";
import { SheetTitle } from "@/components/ui/sheet";
import { mockOrderHistory } from "@/data/fakeData";
import { OrderHistoryItem } from "@/components/orders/OrderHistoryItem";

interface MobileCartPanelProps {
  onClose?: () => void;
}

export const MobileCartPanel = ({ onClose }: MobileCartPanelProps) => {
  const [activeTab, setActiveTab] = useState("cart");
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();

  const CartItemComponent = ({ item }: { item: CartItem }) => (
    <div className="flex gap-3 py-3 border-b last:border-0">
      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          width={64}
          height={64}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1">
        <div className="flex justify-between">
          <h4 className="text-sm font-medium">{item.name}</h4>
          <button
            onClick={() => removeItem(item.id)}
            className="text-gray-400 hover:text-red-500"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-1">GH₵{item.price} each</p>

        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center border rounded-lg">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-0.5 px-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
              disabled={item.quantity <= 1}
            >
              <Minus className="w-2.5 h-2.5" />
            </button>
            <span className="w-6 text-center text-xs">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-0.5 px-1.5 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Plus className="w-2.5 h-2.5" />
            </button>
          </div>
          <span className="text-sm font-medium">
            GH₵{item.price * item.quantity}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b">
        {onClose && (
          <button onClick={onClose} className="p-1">
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        <SheetTitle className="text-xl font-semibold">Shopping Cart</SheetTitle>
        <span className="text-sm text-gray-500 ml-auto">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="cart"
        value={activeTab}
        onValueChange={setActiveTab}
        className="flex-1 flex flex-col overflow-y-scroll!"
      >
        <TabsList className="grid grid-cols-2 mx-4 mt-2">
          <TabsTrigger value="cart" className="text-sm">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Cart
          </TabsTrigger>
          <TabsTrigger value="history" className="text-sm">
            <History className="w-4 h-4 mr-2" />
            History
          </TabsTrigger>
        </TabsList>

        {/* Cart Tab */}
        <TabsContent value="cart" className="flex-1 overflow-y-auto px-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            <div className="divide-y">
              {items.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="flex-1 overflow-y-auto px-4">
          {mockOrderHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <History className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500">No order history</p>
            </div>
          ) : (
            <div className="space-y-2 py-2">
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
        <div className="border-t p-4">
          <div className="flex justify-between items-center mb-3">
            <span className="font-medium">Total</span>
            <span className="text-lg font-bold text-primary">
              GH₵{totalPrice}
            </span>
          </div>
          <Button className="w-full bg-primary hover:bg-primary-dark text-white h-11">
            Checkout
          </Button>
        </div>
      )}
    </div>
  );
};
