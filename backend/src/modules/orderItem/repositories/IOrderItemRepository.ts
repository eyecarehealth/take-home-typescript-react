import { IBaseRepository } from "@/shared/repositories";
import { OrderItem } from "../orderItem.entity";

export interface IOrderItemRepository extends IBaseRepository<OrderItem> {}
