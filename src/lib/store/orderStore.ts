import { create } from 'zustand';
import { OrderSummary, OrderStatus } from '@/types/order';
import { mockOrderHistory } from '@/data/fakeData';

interface OrderStore {
  orders: OrderSummary[];
  isLoading: boolean;
  error: string | null;
  
  // Fetch orders (will connect to API later)
  fetchOrders: (customerId?: string) => Promise<void>;
  
  // Get single order
  getOrder: (id: number) => OrderSummary | undefined;
  
  // Filter orders by status
  getOrdersByStatus: (status: OrderStatus) => OrderSummary[];
  
  // Sort orders
  getSortedOrders: (sortBy: 'date' | 'total', order: 'asc' | 'desc') => OrderSummary[];
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: mockOrderHistory, // Initialize with mock data
  isLoading: false,
  error: null,

  fetchOrders: async (customerId?: string) => {
    set({ isLoading: true, error: null });
    try {
      // This will be replaced with actual API call
      // const response = await api.get('/orders', { params: { customerId } });
      // set({ orders: response.data, isLoading: false });
      
      // For now, simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ orders: mockOrderHistory, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch orders', isLoading: false });
    }
  },

  getOrder: (id: number) => {
    return get().orders.find(order => order.id === id);
  },

  getOrdersByStatus: (status: OrderStatus) => {
    return get().orders.filter(order => order.status === status);
  },

  getSortedOrders: (sortBy, order) => {
    const orders = [...get().orders];
    return orders.sort((a, b) => {
      if (sortBy === 'date') {
        return order === 'asc' 
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return order === 'asc' ? a.total - b.total : b.total - a.total;
      }
    });
  },
}));