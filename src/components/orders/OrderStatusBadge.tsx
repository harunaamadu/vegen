import { OrderStatus } from '@/types/order';
import { ORDER_STATUS_CONFIG, getStatusClasses } from '@/constants/orders';

interface OrderStatusBadgeProps {
  status: OrderStatus;
  className?: string;
}

export const OrderStatusBadge = ({ status, className = '' }: OrderStatusBadgeProps) => {
  const config = ORDER_STATUS_CONFIG[status];
  
  return (
    <span className={`${getStatusClasses(status)} ${className}`}>
      {config.label}
    </span>
  );
};