"use client";

import { DataGrid, GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import { Box, Skeleton, Stack } from "@mui/material";

export type PaginationTableProps  = {
  page: number;
  pageSize: number;
  rowCount: number;
  onPageChange: (model: GridPaginationModel) => void;
};

type DataTableProps<T> = {
  rows: T[];
  columns: GridColDef[];
  loading?: boolean;
} & PaginationTableProps ;

export function DataTable<T extends { id: string | number }>({
  rows,
  columns,
  loading = false,
  page,
  pageSize,
  rowCount,
  onPageChange,
}: DataTableProps<T>) {
  if (loading) return <TableSkeleton />;

  return (
    <Box
      sx={{
        width: "100%",
        background: "var(--bg-secondary)",
        borderRadius: 3,
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow)",
        overflow: "hidden",

        "& .MuiDataGrid-root": {
          border: "none",
          color: "var(--text-primary)",
          fontSize: 14,
        },

        "& .MuiDataGrid-columnHeaders": {
          background: "transparent",
          borderBottom: "1px solid var(--border)",
          fontWeight: 600,
        },

        "& .MuiDataGrid-cell": {
          borderBottom: "1px solid var(--border)",
        },

        "& .MuiDataGrid-row:hover": {
          background: "var(--accent-bg)",
        },

        "& .MuiDataGrid-footerContainer": {
          borderTop: "1px solid var(--border)",
        },
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        paginationMode="server"
        rowCount={rowCount}
        pageSizeOptions={[5, 10, 20]}
        paginationModel={{
          page,
          pageSize,
        }}
        onPaginationModelChange={onPageChange}
        disableRowSelectionOnClick
        autoHeight
      />
    </Box>
  );
}

export const TableSkeleton = () => {
  return (
    <Stack spacing={1}>
      {Array.from({ length: 8 }).map((_, i) => (
        <Skeleton key={i} variant="rounded" height={40} />
      ))}
    </Stack>
  );
};
