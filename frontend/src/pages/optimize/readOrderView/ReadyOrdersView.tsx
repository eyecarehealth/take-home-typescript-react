import { Order } from "@/services";
import { formatCurrency } from "@/shared";
import { Stack, Typography, Paper } from "@mui/material";

interface ReadyOrdersViewProps {
  orders: Order[];
  loading: boolean;
}

export const ReadyOrdersView = ({ orders, loading }: ReadyOrdersViewProps) => {
  return (
    <Stack spacing={3}>
      <Typography variant="h6" fontWeight="bold">
        Pedidos Prontos
      </Typography>

      {loading && <Typography>Carregando...</Typography>}

      {!loading && orders.length === 0 && (
        <Typography>Nenhum pedido pronto</Typography>
      )}

      <Stack spacing={2} direction='row' alignItems='center' justifyContent='start' >
        {orders?.map((order) => (
          <Paper key={order.id} sx={{ p: 2 }}>
            <Typography fontWeight="bold">
              Pedido #{order.id}
            </Typography>

            <Typography>
              Cliente: {order.customerName}
            </Typography>

            <Typography>
              Endereço: {order.deliveryAddress}
            </Typography>

            <Typography>
              Total: {formatCurrency(order.totalAmount)}
            </Typography>
          </Paper>
        ))}
      </Stack>
    </Stack>
  );
};