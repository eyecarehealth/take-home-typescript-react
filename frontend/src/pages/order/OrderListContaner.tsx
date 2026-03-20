import { useOrders } from "@/services";
import { OrderList } from "./OrderList";
import { Stack } from "@mui/material";
import { useState } from "react";
import { Modal } from "@/components/modal/modal";
import { UpdatestatusContainer } from "./updatestatus/UpdateStatusContainer";
import { AssignContainer } from "./assign/AssignContainer";
import Drawer from "@/components/drawer";
import { OrderDetails } from "./details/Details";
import { GenericAction } from "@/shared";
import { OrderListHeader } from "./OrderListHeader";

export const OrderListContaner = () => {
  const [action, setAction] = useState<GenericAction | null>(null);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const onClose = () => setAction(null);

  const { data, isLoading, refetch, isFetching } = useOrders({
    page,
    limit: pageSize,
  });

  const currentSelectedId = action?.row?.id;

  return (
    <Stack spacing={2}>
      <OrderListHeader refresh={refetch} isFething={isFetching && !isLoading} />
      <OrderList
        setAction={(value) => setAction(value as GenericAction)}
        rows={data}
        isLoading={isLoading}
        page={page}
        pageSize={pageSize}
        rowCount={data?.pagination.total || 0}
        onPageChange={({ page, pageSize }) => {
          setPage(page);
          setPageSize(pageSize);
        }}
      />

      <Modal
        {...{
          onClose,
          title: "Atualizar stautus do pedido",
          description: "",
          open: !!action && action?.name === "update-status",
          children: (
            <UpdatestatusContainer {...{ id: currentSelectedId, onClose }} />
          ),
        }}
      />

      <Modal
        {...{
          onClose,
          title: "Atribuir entregador",
          description: "",
          open: !!action && action?.name === "assign",
          children: <AssignContainer {...{ id: currentSelectedId, onClose }} />,
        }}
      />

      <Drawer
        {...{
          title: "Detalhes do pedido",
          open: !!action && action?.name === "details",
          onClose,
          children: <OrderDetails {...{ onClose, id: currentSelectedId }} />,
        }}
      />
    </Stack>
  );
};
