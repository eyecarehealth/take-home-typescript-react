import { GridRowModel } from "@mui/x-data-grid";

export interface IPaginationList<T> {
  data: T[];
  pagination: IPagination;
}

export interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export type BaseModel = {
  id:string; 
  createdAt: Date; 
  deleteAt: Date; 
  updatedAt: Date;
}


export type GenericAction = { name: string; row: Partial<GridRowModel> };