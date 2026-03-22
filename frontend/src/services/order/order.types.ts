import { BaseModel, OrderStatus } from "@/shared";
import { OrderItem } from "../orderItem/orderItem.types";
import { DeliveryPerson } from "../deliveryPerson";

export type Order = {
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  latitude: number;
  longitude: number;
  status: OrderStatus;
  totalAmount: number;
  deliveryPersonId?: string;
  deliveryPerson?: DeliveryPerson;
  items: OrderItem[];
} & BaseModel;

export type OrderCreatePayload = {} & Omit<
  Order,
  | "id"
  | "createdAt"
  | "updatedAt"
  | "deleteAt"
  | "deliveryPerson"
  | "totalAmount"
>;

export type UpdateOrderStatusPayload = {
  status: OrderStatus;
};

export type AssignDeliveryPayload = {
  deliveryPersonId: string;
};

export type OrderQueryFilters = {
  limit: number;
  page: number;
  status?: OrderStatus;
  order_created_at?: string;
};
