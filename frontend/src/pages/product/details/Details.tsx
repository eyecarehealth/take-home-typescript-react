import { useProduct } from "@/services/product";
import { formatCurrency, getProductCategoryDisplay } from "@/shared";
import { Box, Button, Divider, Stack, Typography } from "@mui/material";

type ProductDetailsProps = {
  id: string;
  onClose: () => void;
};

export const ProductDetails = ({ id, onClose }: ProductDetailsProps) => {
  const { data, isLoading } = useProduct(id!);

  if (isLoading) return <>Carregando...</>;
  if (!data) return <>Produto não encontrado</>;

  return (
    <Stack spacing={3}>
      {data.imageUrl && (
        <Box
          sx={{
            height: 180,
            backgroundImage: `url(${data.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: 2
          }}
        />
      )}

      <Stack spacing={2} px={2}>
        <Stack direction="row" justifyContent="space-between">
          <Box>
            <Typography variant="h6">{data.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {getProductCategoryDisplay(data.category)}
            </Typography>
          </Box>
        </Stack>

        <Typography variant="h5" fontWeight="bold">
          {formatCurrency(data.price)}
        </Typography>

        <Divider />

        <Box>
          <Typography variant="subtitle2" color="text.secondary">
            Descrição
          </Typography>
          <Typography variant="body2">{data.description}</Typography>
        </Box>

        <Divider />

        <Stack direction="row" spacing={2}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Tempo de preparo
            </Typography>
            <Typography variant="body1">{data.preparationTime} min</Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary">
              Categoria
            </Typography>
            <Typography variant="body1">
              {getProductCategoryDisplay(data.category)}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        <Box>
          <Typography variant="caption" display="block">
            Criado em: {new Date(data.createdAt).toLocaleString()}
          </Typography>
          <Typography variant="caption" display="block">
            Atualizado em: {new Date(data.updatedAt).toLocaleString()}
          </Typography>
        </Box>

        <Stack direction="row" spacing={2} justifyContent="flex-end" pt={1}>
          <Button variant="outlined" onClick={onClose}>
            Fechar
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};
