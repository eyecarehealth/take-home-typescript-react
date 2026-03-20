import { Button, Stack, Typography } from "@mui/material";
import { RotateCcw } from "lucide-react";

type OrderListHeaderProps = {
  refresh: () => void;
  isFething: boolean
};

export const OrderListHeader = ({ refresh, isFething}: OrderListHeaderProps) => {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      <Typography variant="h4">Pedidos</Typography>
      <Button onClick={refresh} variant="outlined">
        <RotateCcw />
        {isFething ? "Atualizando... " : "Atualizar listagem"}
      </Button>
    </Stack>
  );
};
