import { OrderStatus, StatusConfigMap } from '@/types/order';

// Status configuration with proper typing
export const ORDER_STATUS_CONFIG: StatusConfigMap = {
  Pending: {
    label: 'Pending',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    darkBgColor: 'dark:bg-yellow-900/30',
    textColor: 'text-yellow-600',
    progress: 0,
  },
  Processing: {
    label: 'Processing',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    darkBgColor: 'dark:bg-blue-900/30',
    textColor: 'text-blue-600',
    progress: 25,
  },
  Shipped: {
    label: 'Shipped',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    darkBgColor: 'dark:bg-purple-900/30',
    textColor: 'text-purple-600',
    progress: 50,
  },
  Delivered: {
    label: 'Delivered',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    darkBgColor: 'dark:bg-green-900/30',
    textColor: 'text-green-600',
    progress: 100,
  },
  Cancelled: {
    label: 'Cancelled',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    darkBgColor: 'dark:bg-red-900/30',
    textColor: 'text-red-600',
    progress: 0,
  },
  Refunded: {
    label: 'Refunded',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    darkBgColor: 'dark:bg-orange-900/30',
    textColor: 'text-orange-600',
    progress: 0,
  },
  'On Hold': {
    label: 'On Hold',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    darkBgColor: 'dark:bg-gray-800',
    textColor: 'text-gray-600',
    progress: 0,
  },
};

// Helper function to get status badge classes
export const getStatusClasses = (status: OrderStatus): string => {
  const config = ORDER_STATUS_CONFIG[status];
  return `text-xs px-2 py-0.5 ${config.bgColor} ${config.darkBgColor} ${config.color} rounded-full`;
};

// Helper function to format order date
export const formatOrderDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Helper function to generate order number
export const generateOrderNumber = (id: number): string => {
  return `#ORD-${id.toString().padStart(3, '0')}`;
};