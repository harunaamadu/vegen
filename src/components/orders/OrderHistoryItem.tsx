// components/orders/OrderHistoryItem.tsx
import { OrderSummary } from '@/types/order';
import { OrderStatusBadge } from './OrderStatusBadge';
import { formatOrderDate } from '@/constants/orders';
import { Button } from '@/components/ui/button';

interface OrderHistoryItemProps {
  order: OrderSummary;
  onViewDetails?: (orderId: number) => void;
}

export const OrderHistoryItem = ({ order, onViewDetails }: OrderHistoryItemProps) => (
  <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
    <div className="flex justify-between items-center">
      <span className="text-sm font-medium">
        {order.orderNumber || `Order #${order.id}`}
      </span>
      <OrderStatusBadge status={order.status} />
    </div>
    
    <div className="flex justify-between items-center mt-2">
      <div>
        <p className="text-sm">{formatOrderDate(order.date)}</p>
        <p className="text-xs text-gray-500 mt-0.5">
          {order.items} {order.items === 1 ? 'item' : 'items'}
        </p>
      </div>
      <span className="font-semibold text-lg">GH₵{order.total.toFixed(2)}</span>
    </div>

    {onViewDetails && (
      <div className="mt-3 pt-2 border-t border-gray-200 dark:border-gray-700">
        <Button
          variant="link"
          size="sm"
          className="p-0 h-auto text-primary"
          onClick={() => onViewDetails(order.id)}
        >
          View Order Details →
        </Button>
      </div>
    )}
  </div>
);