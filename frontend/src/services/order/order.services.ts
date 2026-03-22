import { IPaginationList } from "@/shared";
import apiService from "../config/axios.config";
import { OptimizeAssignmentResponse } from "../reports";
import {
  AssignDeliveryPayload,
  Order,
  OrderCreatePayload,
  OrderQueryFilters,
  UpdateOrderStatusPayload,
} from "./order.types";

interface IOrderAPI {
  create: (data: OrderCreatePayload) => Promise<Order>;
  findAll: (params?: OrderQueryFilters) => Promise<IPaginationList<Order>>;
  findById: (id: string) => Promise<Order>;
  delete: (id: string) => Promise<void>;
  updateStatus: (id: string, data: UpdateOrderStatusPayload) => Promise<Order>;
  assign: (id: string, data: AssignDeliveryPayload) => Promise<Order>;
  optimizeAssignment: () => Promise<OptimizeAssignmentResponse>;
}

export class OrderAPI implements IOrderAPI {
  async create(payload: OrderCreatePayload) {
    const { data } = await apiService.post("/orders", payload);
    return data as Order;
  }

  async findAll(params?: OrderQueryFilters) {
    const { data } = await apiService.get("/orders", { params });
    return data as IPaginationList<Order>;
  }

  async findById(id: string) {
    const { data } = await apiService.get(`/orders/${id}`);
    return data as Order;
  }

  async delete(id: string) {
    await apiService.delete(`/orders/${id}`);
  }

  async updateStatus(id: string, payload: UpdateOrderStatusPayload) {
    const { data } = await apiService.patch(`/orders/${id}/status`, payload);
    return data as Order;
  }

  async assign(id: string, payload: AssignDeliveryPayload) {
    const { data } = await apiService.patch(`/orders/${id}/assign`, payload);
    return data as Order;
  }

  async optimizeAssignment() {
    const { data } = await apiService.post("/orders/optimize-assignment");
    return data as OptimizeAssignmentResponse;
  }
}
