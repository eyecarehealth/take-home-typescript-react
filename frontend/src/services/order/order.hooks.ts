import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AssignDeliveryPayload,
  OrderCreatePayload,
  OrderQueryFilters,
  UpdateOrderStatusPayload,
} from "./order.types";
import { orderKeys } from "./order.keys";
import { OrderAPI } from "./order.services";
import toast from "react-hot-toast";

const orderAPI = new OrderAPI();

export const useOrders = (filters?: OrderQueryFilters) => {
  return useQuery({
    queryKey: orderKeys.list(filters),
    queryFn: async () => await orderAPI.findAll(filters),
  });
};

export const useOrder = (id: string) => {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: async () => await orderAPI.findById(id),
    enabled: !!id,
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: OrderCreatePayload) => orderAPI.create(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => orderAPI.delete(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};

export const useUpdateOrderStatus = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateOrderStatusPayload;
    }) => orderAPI.updateStatus(id, data),

    onSuccess: (_, variables) => {
      onSuccess?.();
      toast.success("Status do pedido atualizado com sucesso");
      queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: orderKeys.detail(variables.id),
      });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};

export const useAssignDeliveryPerson = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: AssignDeliveryPayload }) =>
      orderAPI.assign(id, data),

    onSuccess: (_, variables) => {
      onSuccess?.();
            toast.success("Entregador atribuido ao pedido com sucesso");

      queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: orderKeys.detail(variables.id),
      });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};

export const useOptimizeAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => orderAPI.optimizeAssignment(),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
      toast.success("Sucesso ao otimizar entregas");
    },
  });
};
