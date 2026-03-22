import { IPaginationList } from "@/shared";
import apiService from "../config/axios.config";

import {
  CreateProductPayload,
  Product,
  ProductQueryFilters,
  UpdateProductPayload,
} from "./product.types";

interface IProductAPI {
  create: (data: CreateProductPayload) => Promise<Product>;
  findAll: (params?: ProductQueryFilters) => Promise<IPaginationList<Product>>;
  findById: (id: string) => Promise<Product>;
  update: (id: string, data: UpdateProductPayload) => Promise<Product>;
  delete: (id: string) => Promise<void>;
}

export class ProductAPI implements IProductAPI {
  async create(payload: CreateProductPayload) {
    const { data } = await apiService.post("/products", payload);
    return data as Product;
  }

  async findAll(params?: ProductQueryFilters) {
    const { data } = await apiService.get("/products", { params });
    return data as IPaginationList<Product>;
  }

  async findById(id: string) {
    const { data } = await apiService.get(`/products/${id}`);
    return data as Product;
  }

  async update(id: string, payload: UpdateProductPayload) {
    const { data } = await apiService.put(`/products/${id}`, payload);
    return data as Product;
  }

  async delete(id: string) {
    await apiService.delete(`/products/${id}`);
  }
}
