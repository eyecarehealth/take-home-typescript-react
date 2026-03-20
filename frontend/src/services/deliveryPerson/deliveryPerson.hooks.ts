import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CreateDeliveryPersonPayload,
  DeliveryPersonQueryFilters,
  UpdateDeliveryPersonPayload,
} from "./deliveryPerson.types";
import { DeliveryPersonAPI } from "./deliveryPerson.services";
import { deliveryPersonKeys } from "./deliveryPerson.keys";
import toast from "react-hot-toast";

const deliveryPersonAPI = new DeliveryPersonAPI();

export const useDeliveryPersons = (filters?: DeliveryPersonQueryFilters) => {
  return useQuery({
    queryKey: deliveryPersonKeys.list(filters),
    queryFn: () => deliveryPersonAPI.findAll(filters),
  });
};

export const useDeliveryPerson = (id: string) => {
  return useQuery({
    queryKey: deliveryPersonKeys.detail(id),
    queryFn: () => deliveryPersonAPI.findById(id),
    enabled: !!id,
  });
};

export const useCreateDeliveryPerson = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateDeliveryPersonPayload) =>
      deliveryPersonAPI.create(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryPersonKeys.lists(),
      });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};

export const useUpdateDeliveryPerson = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateDeliveryPersonPayload;
    }) => deliveryPersonAPI.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: deliveryPersonKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: deliveryPersonKeys.detail(variables.id),
      });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};

export const useDeleteDeliveryPerson = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deliveryPersonAPI.delete(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryPersonKeys.lists(),
      });
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};
