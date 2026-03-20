import { AutocompleteFormField } from "@/components/forms/fields/AutocompleteFormField";
import { SelectOptionType } from "@/components/forms/fields/SelectFormField";
import { Button, Stack } from "@mui/material";

type AssignProps = {
  deliveryPersons: SelectOptionType[];
};

export const Assign = ({ deliveryPersons }: AssignProps) => {
  return (
    <Stack spacing={2}>
      <AutocompleteFormField
        name="deliveryPersonId"
        label="Entregador"
        options={deliveryPersons}
      />

      <Button type="submit" variant="contained">
        Confirmar
      </Button>
    </Stack>
  );
};
