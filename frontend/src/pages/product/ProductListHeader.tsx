import { useAuthContext } from "@/contexts";
import { Button, Stack, Typography } from "@mui/material";
import { Plus, RotateCcw } from "lucide-react";

type ProductListHeaderProps = {
  refresh: () => void;
  create: () => void;
  isFething: boolean;
};

export const ProductListHeader = ({
  refresh,
  isFething,
  create,
}: ProductListHeaderProps) => {
  const { isAdmin } = useAuthContext();
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      <Typography variant="h4">Produtos</Typography>

      <Stack spacing={2} direction="row" alignItems="center">
        <Button onClick={refresh} variant="outlined" startIcon={<RotateCcw />}>
          {isFething ? " Atualizando..." : "Atualizar listagem"}
        </Button>
        {isAdmin && (
          <Button onClick={create} variant="outlined" startIcon={<Plus />}>
            Novo produto
          </Button>
        )}
      </Stack>
    </Stack>
  );
};
