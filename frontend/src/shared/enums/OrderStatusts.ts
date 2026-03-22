export enum OrderStatus {
  PENDING = "pending",
  PREPARING = "preparing",
  READY = "ready",
  DELIVERING = "delivering",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
}

export const getOrderStatusDisplay = (status: OrderStatus): string => {
  const display: { [status: string]: string } = {
    pending: "Pendente",
    preparing: "Preparando",
    ready: "Pronto",
    delivering: "Saiu para entrega",
    delivered: "Entregue",
    cancelled: "Cancelado",
  };
  return display[status];
};

export const getOrderStatusColor = (status: OrderStatus): string => {
  const colors: { [status: string]: string } = {
    pending: "#ec720d",
    preparing: "#3B82F6",
    ready: "#22C55E",    
    delivering: "#A855F7",
    delivered: "#16A34A", 
    cancelled: "#EF4444", 
  };
  return colors[status];
};
