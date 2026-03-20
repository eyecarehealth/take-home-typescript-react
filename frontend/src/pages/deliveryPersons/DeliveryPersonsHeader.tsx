import { Button, Stack, Typography } from "@mui/material";
import { RotateCcw } from "lucide-react";

type DeliveryPersonsHeaderProps = {
  refresh: () => void;
  isFething: boolean
};

export const DeliveryPersonsHeader = ({ refresh, isFething}: DeliveryPersonsHeaderProps) => {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      <Typography variant="h4">Entregadores</Typography>
      <Button onClick={refresh} variant="outlined">
        <RotateCcw />
        {isFething ? "Atualizando..." : "Atualizar listagem"}
      </Button>
    </Stack>
  );
};
