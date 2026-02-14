import { OrderSummary } from "@/types/order";

export const mockOrderHistory: OrderSummary[] = [
  {
    id: 105,
    orderNumber: "#ORD-105",
    date: "2024-02-12T11:00:00Z",
    total: 89.99,
    status: "Processing",
    items: 5,
  },
  {
    id: 101,
    orderNumber: "#ORD-101",
    date: "2024-02-10T10:30:00Z",
    total: 42.5,
    status: "Pending",
    items: 3,
  },
  {
    id: 102,
    orderNumber: "#ORD-102",
    date: "2024-02-05T14:20:00Z",
    total: 36.0,
    status: "Delivered",
    items: 2,
  },
  {
    id: 103,
    orderNumber: "#ORD-103",
    date: "2024-01-28T09:15:00Z",
    total: 58.75,
    status: "Delivered",
    items: 4,
  },
  {
    id: 104,
    orderNumber: "#ORD-104",
    date: "2024-01-28T16:45:00Z",
    total: 58.75,
    status: "Cancelled",
    items: 4,
  },
  {
    id: 106,
    orderNumber: "#ORD-106",
    date: "2024-02-09T13:30:00Z",
    total: 124.5,
    status: "Shipped",
    items: 7,
  },
];
