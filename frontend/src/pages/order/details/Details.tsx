import {
  Button,
  Stack,
  Typography,
  Divider,
  Box,
  List,
  ListItem,
  ListItemText,
  Avatar,
} from "@mui/material";
import { useOrder } from "@/services";
import { formatCurrency, getOrderStatusColor, getOrderStatusDisplay } from "@/shared";

type OrderDetailsProps  = {
  onClose: () => void;
  id?: string;
};

export const OrderDetails = ({ id, onClose }: OrderDetailsProps ) => {
  const { data, isLoading } = useOrder(id!);

  if (isLoading) return <p>Carregando...</p>;
  
  if (!data) return <p>Pedido não encontrado</p>;
  return (
    <Stack spacing={3} p={2} >
      <Stack direction="column" >
        <Typography variant="caption">Pedido #{data.id}</Typography>
        <div
          style={{
            background: getOrderStatusColor(data.status), 
            color: '#fff', 
            padding: '7px', 
            borderRadius: '4px', 
            marginTop: '10px', 
            width: '50%', 
            textAlign: 'center', 
            fontWeight: 'bold'
          }}
        >
          {getOrderStatusDisplay(data.status)}
        </div>
      </Stack>

      <Divider />

      <Box>
        <Typography variant="subtitle2" color="text.secondary">
          Cliente
        </Typography>
        <Typography variant="body1">{data.customerName}</Typography>
        <Typography variant="body2" color="text.secondary">
          {data.customerPhone}
        </Typography>
      </Box>

      <Box>
        <Typography variant="subtitle2" color="text.secondary">
          Endereço de entrega
        </Typography>
        <Typography variant="body2">{data.deliveryAddress}</Typography>
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" color="text.secondary" mb={1}>
          Itens
        </Typography>

        <List dense>
          {data.items.map((item) => (
            <ListItem
              key={item.id}
              secondaryAction={
                <Typography>
                  {formatCurrency(item.quantity * item.unitPrice)}
                </Typography>
              }
            >
              <ListItemText
                primary={item.product.name}
                secondary={`Qtd: ${item.quantity} • ${formatCurrency(item.unitPrice)}`}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider />

      <Stack direction="row" justifyContent="space-between">
        <Typography variant="subtitle1">Total</Typography>
        <Typography variant="h6">{formatCurrency(data.totalAmount)}</Typography>
      </Stack>

      {data.deliveryPerson && (
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar>{data.deliveryPerson.name[0]}</Avatar>
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              Entregador
            </Typography>
            <Typography variant="body1">{data.deliveryPerson.name}</Typography>
          </Box>
        </Stack>
      )}

      <Divider />

      <Box>
        <Typography variant="caption" display="block">
          Criado em: {new Date(data.createdAt).toLocaleString()}
        </Typography>
        <Typography variant="caption" display="block">
          Atualizado em: {new Date(data.updatedAt).toLocaleString()}
        </Typography>
      </Box>

      <Stack direction="row" spacing={2} justifyContent="flex-end">
        <Button variant="outlined" onClick={onClose}>
          Fechar
        </Button>
      </Stack>
    </Stack>
  );
};
