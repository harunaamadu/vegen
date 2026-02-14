// Order status type - union of possible statuses
export type OrderStatus = 
  | 'Pending'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled'
  | 'Refunded'
  | 'On Hold';

// Order interface matching database schema
export interface Order {
  id: number;
  orderNumber?: string; // For formatted order numbers like #ORD-001
  date: string; // ISO date string for easy parsing
  total: number;
  status: OrderStatus;
  items: number;
  
  // Additional fields for future database integration
  customerId?: string;
  paymentMethod?: string;
  shippingAddress?: Address;
  billingAddress?: Address;
  createdAt?: string;
  updatedAt?: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Order summary for lists (what you're currently using)
export interface OrderSummary {
  id: number;
  orderNumber?: string;
  date: string;
  total: number;
  status: OrderStatus;
  items: number;
}

// Status configuration for UI
export interface StatusConfig {
  label: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
  textColor: string;
  icon?: React.ComponentType;
  progress?: number; // For order tracking progress
}

export type StatusConfigMap = Record<OrderStatus, StatusConfig>;