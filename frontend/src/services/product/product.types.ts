import { BaseModel, Category } from "@/shared";

export type Product = {
  name: string;
  price: number;
  description: string;
  category: Category;
  preparationTime: number;
  isAvailable: boolean;
  imageUrl?: string
} & BaseModel;

export type CreateProductPayload = {} & Omit<
  Product,
  | "id"
  | "createdAt"
  | "updatedAt"
  | "deleteAt"
>;

export type UpdateProductPayload = {} & CreateProductPayload

export interface ProductQueryFilters {
  page?: number;
  limit?: number;
  name?: string;
  category?: Category;
  isAvailable?: boolean;
}


