import { OrderStatus } from "@/shared";

export interface DateRangeQuery {
  startDate?: string;
  endDate?: string;
}

export interface RevenueResponse {
  totalRevenue: number;
  startDate: string;
  endDate: string;
  totalOrders: number;
  averageOrderValue: number;
  dailyRevenue: { date: string; revenue: number; orders: number }[];
}

export interface OrdersByStatusResponse {
  data: { status: OrderStatus; count: number }[];
  revenue: RevenueResponse;
}

export interface TopProduct {
  data: {
    productId: string;
    productName: string;
    totalRevenue: number;
    totalQuantity: number;
  }[];
  lastRefresh: Date
}

export interface AverageDeliveryTimeResponse {
  averageTimeMinutes: number;
  startDate?: string;
  endDate?: string;
}

export interface TopProductsQuery extends DateRangeQuery {
  limit?: number;
}

export type OptimizeAssignmentResponse = {
  assignments: {
    orderId: string;
    deliveryPersonId: string;
    estimatedDistanceKm: number;
    orderAddress: string;
    deliveryPersonName: string;
  }[];
  unassigned: {
    orderId: string;
    orderAddress: string;
    reason: string;
  }[];
  totalDistanceKm: number;
  algorithm: string;
  executionTimeMs: number;
};
