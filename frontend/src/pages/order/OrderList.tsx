import { Dispatch, FC, SetStateAction } from "react";
import { DataTable, PaginationTableProps } from "@/components/table";
import { Order } from "@/services";
import {
  formatCurrency,
  GenericAction,
  getOrderStatusColor,
  getOrderStatusDisplay,
  IPaginationList,
} from "@/shared";
import { GridColDef } from "@mui/x-data-grid";
import { IconButton, Stack, Tooltip, Typography } from "@mui/material";
import { RefreshCcw, Search, TruckElectric } from "lucide-react";
import { useAuthContext } from "@/contexts";

type OrderListProps = {
  rows: IPaginationList<Order> | undefined;
  isLoading: boolean;
  setAction: Dispatch<SetStateAction<GenericAction | null>>;
} & PaginationTableProps;

export const OrderList: FC<OrderListProps> = (props) => {
  const { rows, isLoading, setAction, ...rest } = props;
  const { isAdmin } = useAuthContext();

  const columns: GridColDef[] = [
    { field: "customerName", headerName: "Nome do cliente", flex: 0.5 },
    { field: "deliveryAddress", headerName: "Endereço", flex: 1 },
    { field: "deliveryPerson.name", headerName: "Entregador", flex: 1, renderCell: ({row}) => row?.deliveryPerson?.name ?? "Não atribuído"},
    {
      field: "totalAmount",
      headerName: "Total",
      flex: 0.5,
      renderCell({ value }) {
        return formatCurrency(value);
      },
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.5,
      align: "center",
      headerAlign: "center",
      renderCell({ value }) {
        return (
          <Typography
            style={{
              color: "#fff",
              background: getOrderStatusColor(value),
              padding: "8px",
              margin: "2px 0",
              fontSize: "18px",
              fontWeight: "bold",
              borderRadius: "4px",
            }}
          >
            {getOrderStatusDisplay(value)}
          </Typography>
        );
      },
    },
    {
      field: "actions",
      headerName: "Ações",
      flex: 0.5,
      headerAlign: "center",
      align: "center",
      renderCell({ row }) {
        const status = row?.status;
        return (
          <Stack
            direction="row"
            alignItems="center"
            alignContent="center"
            justifyContent="center"
            spacing={2}
            m="8px 0"
          >
            {isAdmin && (
              <Tooltip title="Atualizar status">
                <IconButton
                  disabled={["cancelled", "delivered"].includes(status!)}
                  onClick={() => setAction({ name: "update-status", row })}
                >
                  <RefreshCcw />
                </IconButton>
              </Tooltip>
            )}
            {isAdmin && (
              <Tooltip title="Atribuir um entregador">
                <IconButton
                  disabled={["delivering"].includes(status!)}
                  onClick={() => setAction({ name: "assign", row })}
                >
                  <TruckElectric />
                </IconButton>
              </Tooltip>
            )}
            <Tooltip title="Ver detalhes">
              <IconButton onClick={() => setAction({ name: "details", row })}>
                <Search />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      },
    },
  ];
  return (
    <DataTable
      rows={rows != undefined ? rows.data : []}
      columns={columns}
      loading={isLoading}
      {...rest}
    />
  );
};
