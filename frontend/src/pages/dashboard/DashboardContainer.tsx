import { useTopProducts, useOrdersByStatus } from "@/services/reports";
import { Dashboard } from "./Dashboard";

export const DashboardContainer = () => {
  const { data: topProducts, isLoading: loadingProducts } = useTopProducts({
    limit: 50
  });

  const { data: ordersStatus, isLoading: loadingStatus } = useOrdersByStatus();

  const isLoading = loadingProducts || loadingStatus;

  if (isLoading) {
    return <>Carregando...</>
  }

  return (
    <Dashboard
      topProducts={topProducts}
      ordersStatus={ordersStatus}
      isLoading={isLoading}
    />
  );
};
