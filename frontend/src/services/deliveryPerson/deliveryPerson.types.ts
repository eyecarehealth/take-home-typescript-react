import { BaseModel, VehicleType } from "@/shared";
import { Order } from "../order";

export type DeliveryPerson = {
  name: string;
  phone: string;
  vehicleType: VehicleType;
  isActive: boolean;
  currentLatitude: number;
  currentLongitude: number;
  orders: Order[];
} & BaseModel;

export type CreateDeliveryPersonPayload = {} & Omit<
  DeliveryPerson,
  | "id"
  | "createdAt"
  | "updatedAt"
  | "deleteAt"
  | "orders"
>;

export type UpdateDeliveryPersonPayload  = {} & CreateDeliveryPersonPayload;

export interface DeliveryPersonQueryFilters {
  page?: number;
  limit?: number;
  onlyActive?: boolean;
}
