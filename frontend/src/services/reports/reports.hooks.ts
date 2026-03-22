import { useQuery } from "@tanstack/react-query";
import { ReportsAPI } from "./reports.services";
import { DateRangeQuery, TopProductsQuery } from "./reports.types";
import { reportsKeys } from "./reports.keys";

const reportsAPI = new ReportsAPI();

export const useRevenue = (params: { startDate: string; endDate: string }) => {
  return useQuery({
    queryKey: reportsKeys.revenue(params),
    queryFn: () => reportsAPI.getRevenue(params),
    enabled: !!params?.startDate && !!params?.endDate,
  });
};

export const useOrdersByStatus = () => {
  return useQuery({
    queryKey: reportsKeys.ordersByStatus(),
    queryFn: () => reportsAPI.getOrdersByStatus(),
    refetchInterval: 45_000,
  });
};

export const useTopProducts = (params?: TopProductsQuery) => {
  const query = useQuery({
    queryKey: reportsKeys.topProducts(params),
    queryFn: () => reportsAPI.getTopProducts(params),
    refetchInterval: 45_000,
  });

  const aggregateData = query.data
    ? { ...query.data, lastRefresh: new Date() }
    : undefined;

  return { ...query, data: aggregateData };
};

export const useAverageDeliveryTime = (params?: DateRangeQuery) => {
  return useQuery({
    queryKey: reportsKeys.averageDeliveryTime(params),
    queryFn: () => reportsAPI.getAverageDeliveryTime(params),
  });
};
