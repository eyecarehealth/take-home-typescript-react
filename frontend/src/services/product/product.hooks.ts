import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CreateProductPayload,
  ProductQueryFilters,
  UpdateProductPayload,
} from "./product.types";
import { productKeys } from "./product.keys";
import { ProductAPI } from "./product.services";
import toast from "react-hot-toast";

const productAPI = new ProductAPI();

export const useProducts = (filters?: ProductQueryFilters) => {
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => productAPI.findAll(filters),
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productAPI.findById(id),
    enabled: !!id,
  });
};

export const useCreateProduct = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProductPayload) => productAPI.create(data),
    onSuccess: (data) => {
      toast.success(`Produto ${data?.name ?? ""} criado com sucesso!`);
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
      onSuccess?.();
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};

export const useUpdateProduct = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProductPayload }) =>
      productAPI.update(id, data),

    onSuccess: (data, variables) => {
      toast.success(`Produto ${data?.name ?? ""} atualizado com sucesso!`);

      onSuccess?.();
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: productKeys.detail(variables.id),
      });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};

export const useDeleteProduct = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => productAPI.delete(id),
    onSuccess: () => {
      toast.success("Suceso ao excluir o produto");
      onSuccess?.();
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};
