import { IPaginationList } from "@/shared";
import apiService from "../config/axios.config";
import {
  CreateDeliveryPersonPayload,
  DeliveryPerson,
  DeliveryPersonQueryFilters,
  UpdateDeliveryPersonPayload,
} from "./deliveryPerson.types";

interface IDeliveryPersonAPI {
  create: (data: CreateDeliveryPersonPayload) => Promise<DeliveryPerson>;
  findAll: (params?: DeliveryPersonQueryFilters) => Promise<IPaginationList<DeliveryPerson>>;
  findById: (id: string) => Promise<DeliveryPerson>;
  update: (
    id: string,
    data: UpdateDeliveryPersonPayload,
  ) => Promise<DeliveryPerson>;
  delete: (id: string) => Promise<void>;
}

export class DeliveryPersonAPI implements IDeliveryPersonAPI {
  async create(payload: CreateDeliveryPersonPayload) {
    const { data } = await apiService.post("/delivery-persons", payload);
    return data as DeliveryPerson;
  }

  async findAll(params?: DeliveryPersonQueryFilters) {
    const { data } = await apiService.get("/delivery-persons", { params });
    return data as IPaginationList<DeliveryPerson>;
  }

  async findById(id: string) {
    const { data } = await apiService.get(`/delivery-persons/${id}`);
    return data as DeliveryPerson;
  }

  async update(id: string, payload: UpdateDeliveryPersonPayload) {
    const { data } = await apiService.put(`/delivery-persons/${id}`, payload);
    return data as DeliveryPerson;
  }

  async delete(id: string) {
    await apiService.delete(`/delivery-persons/${id}`);
  }
}
