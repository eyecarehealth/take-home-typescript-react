import { BaseModel } from "@/shared";
import { Product } from "../product";

export type OrderItem = {
  name: string;
  product: Product;
  quantity: number;
  unitPrice: number;
} & BaseModel;
