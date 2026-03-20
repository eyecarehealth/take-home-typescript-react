export const reportsKeys = {
  all: ["reports"] as const,

  revenue: (params: { startDate: string; endDate: string }) =>
    [...reportsKeys.all, "revenue", params] as const,
  ordersByStatus: () => [...reportsKeys.all, "orders-by-status"] as const,
  topProducts: (params?: unknown) =>
    [...reportsKeys.all, "top-products", params] as const,
  averageDeliveryTime: (params?: unknown) =>
    [...reportsKeys.all, "average-delivery-time", params] as const,
};
