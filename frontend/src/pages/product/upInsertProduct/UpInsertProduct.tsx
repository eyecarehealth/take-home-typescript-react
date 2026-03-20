import { CurrencyFormField } from "@/components/forms/fields/CurrencyFormField";
import { SelectFormField } from "@/components/forms/fields/SelectFormField";
import { TextFormField } from "@/components/forms/fields/TextFormField";
import { Button, Stack } from "@mui/material";

export const UpInsertProduct = () => {
  return (
    <Stack spacing={2}>
      <TextFormField
        label="Nome"
        name="name"
        variant="outlined"
        required
        fullWidth
      />
      <TextFormField label="URL" name="imageUrl" variant="outlined" fullWidth />
      <SelectFormField
        name="category"
        label="Categoria"
        required
        options={[
          { label: "Refeição", value: "meal" },
          { label: "Bebida", value: "drink" },
          { label: "Sobremesa", value: "dessert" },
          { label: "Acompanhamento", value: "side" },
        ]}
      />
      
      <TextFormField
        label="Tempo de preparo"
        name="preparationTime"
        type="number"
        variant="outlined"
        fullWidth
        required
      />
      
      <CurrencyFormField label="Preço" name="price" />

      <TextFormField
        label="Descrição"
        name="description"
        variant="outlined"
        fullWidth
        required
        rows={4}
        multiline
      />

      <Button type="submit" variant="contained">
        Salvar
      </Button>
    </Stack>
  );
};
