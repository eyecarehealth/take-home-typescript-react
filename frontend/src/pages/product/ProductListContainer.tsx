import { ProductList } from "./ProductList";
import { Stack } from "@mui/material";
import { UpdateProductPayload, useDeleteProduct, useProducts, useUpdateProduct } from "@/services/product";
import { useState } from "react";
import { GenericAction } from "@/shared";
import { Modal } from "@/components/modal/modal";
import { Action } from "@/components/action/action";
import { ProductListHeader } from "./ProductListHeader";
import Drawer from "@/components/drawer";
import { ProductDetails } from "./details/Details";
import { UpInsertProductContainer } from "./upInsertProduct/UpInsertProductContainer";

export const ProductListContainer = () => {
  const [action, setAction] = useState<GenericAction | null>(null);

  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const onClose = () => setAction(null);

  const { data, isLoading, isFetching, refetch } = useProducts({
    page,
    limit: pageSize,
  });

  const { mutateAsync } = useDeleteProduct(onClose);
  const { mutateAsync: updateMutateAsync } = useUpdateProduct();

  const currentSelectedId = action?.row?.id;

  const handleIsAvailable = async (id: string, data:UpdateProductPayload) => {
await updateMutateAsync({
  id, 
  data
})
  }

  return (
    <Stack spacing={2}>
      <ProductListHeader
        create={() => setAction({ name: "create", row: {} })}
        isFething={isFetching}
        refresh={refetch}
      />

      <ProductList
        setAction={(value) => setAction(value as GenericAction)}
        rows={data}
        handleIsAvailable={handleIsAvailable}
        isLoading={isLoading}
        page={page}
        pageSize={pageSize}
        rowCount={data?.pagination.total ?? 0}
        onPageChange={({ page, pageSize }) => {
          setPage(page);
          setPageSize(pageSize);
        }}
      />

      <Modal
        {...{
          onClose,
          title: "Excluir",
          description: "Tem certeza que deseja excluir o produto selecionado?",
          open: !!action && action?.name === "delete",
          children: (
            <Action
              {...{
                action: async () => await mutateAsync(currentSelectedId),
              }}
            />
          ),
        }}
      />

      <Drawer
        {...{
          title: "Detalhes do produto",
          open: !!action && action?.name === "details",
          onClose,
          children: <ProductDetails {...{ onClose, id: currentSelectedId }} />,
        }}
      />

      <Drawer
        {...{
          title: action?.name === 'create' ? 'Criar produto' : 'Editar produto',
          open: !!action && ['create', 'update'].includes(action?.name),
          onClose,
          children: <UpInsertProductContainer {...{ onClose, existsItem: action?.row }} />,
        }}
      />
    </Stack>
  );
};
