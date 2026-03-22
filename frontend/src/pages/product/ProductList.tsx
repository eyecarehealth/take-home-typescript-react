import { Dispatch, FC, SetStateAction } from "react";
import { DataTable, PaginationTableProps } from "@/components/table";
import {
  GenericAction,
  getProductCategoryColor,
  getProductCategoryDisplay,
  IPaginationList,
} from "@/shared";
import { GridColDef } from "@mui/x-data-grid";
import { Product, UpdateProductPayload } from "@/services/product";
import { useAuthContext } from "@/contexts";
import { IconButton, Stack, Switch, Tooltip, Typography } from "@mui/material";
import { Pen, Search, Trash } from "lucide-react";

type ProductListProps = {
  rows: IPaginationList<Product> | undefined;
  isLoading: boolean;
  setAction: Dispatch<SetStateAction<GenericAction>>;
  handleIsAvailable: (id: string, data: UpdateProductPayload) => void;
} & PaginationTableProps;

export const ProductList: FC<ProductListProps> = (props) => {
  const { isLoading, rows, setAction, handleIsAvailable, ...rest } = props;
  const { isAdmin } = useAuthContext();

  const columns: GridColDef[] = [
    {
      field: "isAvailable",
      headerName: "Disponível",
      flex: 0.2,
      headerAlign: "center",
      align: "center",
      renderCell({ row, id, value }) {
        const isAvailable = value === true;
        
        return (
          <div style={{}}>
            <Switch
              disabled={!isAdmin}
              checked={isAvailable}
              color={!isAdmin ? "default" : "success"}
              onChange={(_, check) => {
                handleIsAvailable(id as string, {
                  category: row?.category,
                  description: row?.description,
                  name: row?.name,
                  preparationTime: row?.preparationTime,
                  price: row?.price,
                  imageUrl: row?.imageUrl ?? null,
                  isAvailable: check
                });
              }}
            />
          </div>
        );
      },
    },
    { field: "name", headerName: "Nome", flex: 0.5 },
    { field: "description", headerName: "Descrição", flex: 1 },
    {
      field: "category",
      headerName: "Categoria",
      flex: 0.3,
      align: "center",
      headerAlign: "center",
      renderCell({ value }) {
        return (
          <Typography
            style={{
              color: "#fff",
              background: getProductCategoryColor(value),
              padding: "8px",
              margin: "2px 0",
              fontSize: "18px",
              fontWeight: "bold",
              borderRadius: "4px",
            }}
          >
            {getProductCategoryDisplay(value)}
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
        return (
          <Stack
            direction="row"
            alignItems="center"
            alignContent="center"
            justifyContent="center"
            spacing={2}
            m="8px 0"
          >
            {isAdmin && <Tooltip title="Editar">
              <IconButton
                onClick={() => setAction({ name: "update", row })}
              >
                <Pen />
              </IconButton>
            </Tooltip>}
            {isAdmin && <Tooltip title="Excluir">
              <IconButton
                onClick={() => setAction({ name: "delete", row })}
              >
                <Trash />
              </IconButton>
            </Tooltip>}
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
