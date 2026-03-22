import { Stack } from "@mui/material";
import { useState } from "react";
import { DeliveryPersonsList } from "./DeliveryPersonsList";
import { useDeliveryPersons } from "@/services";
import { DeliveryPersonsHeader } from "./DeliveryPersonsHeader";

export const DeliveryPersonsListContainer = () => {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading, refetch, isFetching } = useDeliveryPersons({
    page,
    limit: pageSize,
  });

  return (
    <Stack spacing={2}>
      <DeliveryPersonsHeader
        refresh={refetch}
        isFething={isFetching && !isLoading}
      />
      <DeliveryPersonsList
        rows={data}
        isLoading={isLoading}
        page={page}
        pageSize={pageSize}
        rowCount={data?.pagination.total ?? 0}
        onPageChange={({ page, pageSize }) => {
          setPage(page);
          setPageSize(pageSize);
        }}
      />
    </Stack>
  );
};
