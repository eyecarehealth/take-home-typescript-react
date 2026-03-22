import { useOrders } from "@/services";
import { ReadyOrdersView } from "./ReadyOrdersView";
import { OrderStatus } from "@/shared";

export const ReadyOrdersContainer = () => {
  const { data, isLoading } = useOrders({
    status: OrderStatus.READY, 
    limit: 50, 
    page: 0
  });

  return (
    <ReadyOrdersView
      orders={data?.data ?? []}
      loading={isLoading}
    />
  );
};