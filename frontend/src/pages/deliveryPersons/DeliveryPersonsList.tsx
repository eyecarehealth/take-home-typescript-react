import { FC } from "react";
import { DataTable, PaginationTableProps } from "@/components/table";
import { getVehicleColor, getVehicleDisplay, IPaginationList } from "@/shared";
import { GridColDef } from "@mui/x-data-grid";
import { DeliveryPerson } from "@/services";
import { Switch, Typography } from "@mui/material";

type DeliveryPersonsListProps = {
  rows: IPaginationList<DeliveryPerson> | undefined;
  isLoading: boolean;
} & PaginationTableProps;

export const DeliveryPersonsList: FC<DeliveryPersonsListProps> = (props) => {
  const { isLoading, rows, ...rest } = props;
  const columns: GridColDef[] = [
    {
      field: "isActive",
      headerName: "Ativo",
      flex: 1,
      headerAlign: "left",
      align: "left",
      renderCell({ value }) {
        return <Switch disabled={true} checked={value} color="success" />;
      },
    },
    { field: "name", headerName: "Nome", flex: 1 },
    { field: "phone", headerName: "Telefone", flex: 1 },
    {
      field: "vehicleType",
      headerName: "Tipo de veículo",
      flex: 0.5,
      headerAlign: "center",
      align: "center",
      renderCell({ value }) {
        return (
          <Typography
            style={{
              color: "#fff",
              background: getVehicleColor(value),
              padding: "8px",
              margin: "2px 0",
              fontSize: "18px",
              fontWeight: "bold",
              borderRadius: "4px",
            }}
          >
            {getVehicleDisplay(value)}
          </Typography>
        );
      },
    },
    {
      field: "count",
      headerName: "Total de pedidos",
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell({ row }) {
        return row["orders"]?.length ?? 0;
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
