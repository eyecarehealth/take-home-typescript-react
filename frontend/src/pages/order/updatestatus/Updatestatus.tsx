import { SelectFormField } from "@/components/forms/fields/SelectFormField";
import { Button, Stack } from "@mui/material";

export const Updatestatus = () => {
  return (
    <Stack spacing={2}>
      <SelectFormField
        name="status"
        label="Status"
        options={[
          { label: "Pendente", value: "pending" },
          { label: "Preparando", value: "preparing" },
          { label: "Pronto", value: "ready" },
          { label: "Saiu para entrega", value: "delivering" },
          { label: "Entregue", value: "delivered" },
          { label: "Cancelado", value: "cancelled" },
        ]}
      />

      <Button type="submit" variant="contained">Confirmar</Button>
    </Stack>
  );
};
