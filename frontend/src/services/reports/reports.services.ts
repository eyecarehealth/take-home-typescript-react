import apiService from "../config/axios.config";
import {
  AverageDeliveryTimeResponse,
  DateRangeQuery,
  OrdersByStatusResponse,
  RevenueResponse,
  TopProduct,
  TopProductsQuery,
} from "./reports.types";

interface IReportsAPI {
  getRevenue: (params: {
    startDate: string;
    endDate: string;
  }) => Promise<RevenueResponse>;
  getOrdersByStatus: () => Promise<OrdersByStatusResponse>;
  getTopProducts: (params?: TopProductsQuery) => Promise<TopProduct>;
  getAverageDeliveryTime: (
    params?: DateRangeQuery,
  ) => Promise<AverageDeliveryTimeResponse>;
}

export class ReportsAPI implements IReportsAPI {
  async getRevenue(params: { startDate: string; endDate: string }) {
    const { data } = await apiService.get("/reports/revenue", { params });
    return data as RevenueResponse;
  }

  async getOrdersByStatus() {
    const { data } = await apiService.get("/reports/orders-by-status");
    return data as OrdersByStatusResponse;
  }

  async getTopProducts(params?: TopProductsQuery) {
    const { data } = await apiService.get("/reports/top-products", { params });
    return data as TopProduct;
  }

  async getAverageDeliveryTime(params?: DateRangeQuery) {
    const { data } = await apiService.get("/reports/average-delivery-time", {
      params,
    });
    return data as AverageDeliveryTimeResponse;
  }
}
