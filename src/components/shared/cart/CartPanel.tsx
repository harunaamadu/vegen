"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, History, Trash2, Plus, Minus } from "lucide-react";
import { SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CartItem, useCartStore } from "@/lib/store/cartStore";
import { mockOrderHistory } from "@/data/fakeData";
import { OrderHistoryItem } from "@/components/orders/OrderHistoryItem";

const CartPanel = () => {
  const [activeTab, setActiveTab] = useState("cart");

  // Get cart state and actions from store
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } =
    useCartStore();
  const totalPrice = getTotalPrice();
  const totalItems = useCartStore((state) => state.getTotalItems());

  const handleQuantityChange = (item: CartItem, newQuantity: number) => {
    updateQuantity(item.id, newQuantity);
  };

  const CartItemComponent = ({ item }: { item: CartItem }) => (
    <div className="flex gap-3 pb-4 border-b last:border-0">
      {/* Product Image */}
      <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1">
        <div className="flex justify-between">
          <Link href={`/product/${item.id}`} className="hover:text-primary">
            <h4 className="text-sm font-medium">{item.name}</h4>
          </Link>
          <button
            onClick={() => removeItem(item.id)}
            className="text-gray-400 hover:text-red-500 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-1">{item.category}</p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border rounded-lg">
            <button
              onClick={() => handleQuantityChange(item, item.quantity - 1)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg"
              disabled={item.quantity <= 1}
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              onClick={() => handleQuantityChange(item, item.quantity + 1)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg"
              disabled={item.quantity >= (item.maxQuantity || 10)}
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
          <span className="text-sm font-semibold">
            GH₵{item.price * item.quantity}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header with Cart Summary */}
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <SheetTitle className="text-lg font-semibold">
            Shopping Cart
          </SheetTitle>
          <p className="text-xs text-gray-500 mt-1">
            {totalItems} {totalItems === 1 ? "item" : "items"}
          </p>
        </div>
        <SheetDescription className="sr-only">
          Review your selected items and order history
        </SheetDescription>
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="cart"
        value={activeTab}
        onValueChange={setActiveTab}
        className="flex-1 flex flex-col"
      >
        <TabsList className="grid w-full grid-cols-2 mt-4 overflow-y-scroll!">
          <TabsTrigger value="cart" className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            Cart ({items.length})
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="w-4 h-4" />
            History
          </TabsTrigger>
        </TabsList>

        {/* Cart Tab Content */}
        <TabsContent value="cart" className="flex-1 overflow-y-auto mt-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500 dark:text-gray-400">
                Your cart is empty
              </p>
              <Button variant="link" className="mt-2 text-primary">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}

              {/* Clear Cart Button */}
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        {/* History Tab Content */}
        <TabsContent value="history" className="flex-1 overflow-y-auto mt-4">
          {mockOrderHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <History className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500 dark:text-gray-400">
                No order history yet
              </p>
              <Button variant="link" className="mt-2 text-primary">
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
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

      {/* Cart Footer - Only show in cart tab with items */}
      {activeTab === "cart" && items.length > 0 && (
        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-500">Subtotal</span>
            <span className="font-medium">GH₵{totalPrice}</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="font-medium">Total</span>
            <span className="text-lg font-bold text-primary">
              GH₵{totalPrice}
            </span>
          </div>
          <Button className="w-full bg-primary hover:bg-primary-dark text-white">
            Proceed to Checkout
          </Button>
          <p className="text-xs text-center text-gray-500 mt-2">
            Shipping and taxes calculated at checkout
          </p>
        </div>
      )}
    </div>
  );
};

export default CartPanel;
