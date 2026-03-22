export const deliveryPersonKeys = {
  all: ["delivery-persons"] as const,
  lists: () => [...deliveryPersonKeys.all, "list"] as const,
  list: (filters?: unknown) =>
    [...deliveryPersonKeys.lists(), { filters }] as const,
  details: () => [...deliveryPersonKeys.all, "detail"] as const,
  detail: (id: string) => [...deliveryPersonKeys.details(), id] as const,
};