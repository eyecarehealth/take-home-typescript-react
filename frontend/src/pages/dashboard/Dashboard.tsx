import { OrdersByStatusResponse, TopProduct } from "@/services/reports";
import { getOrderStatusColor, getOrderStatusDisplay } from "@/shared";
import {
  Stack,
  Typography,
  Paper,
  CircularProgress,
  useTheme,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  topProducts?: TopProduct;
  ordersStatus?: OrdersByStatusResponse;
  isLoading: boolean;
}

export const Dashboard = ({ topProducts, ordersStatus, isLoading }: Props) => {
  const theme = useTheme();

  if (isLoading)
    return (
      <Stack alignItems="center" mt={5}>
        <CircularProgress />
      </Stack>
    );

  const productsData =
    topProducts?.data?.map((p) => ({
      name: p.productName,
      total: p.totalQuantity,
    })) || [];

  return (
    <Stack spacing={3} p={2}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: theme.palette.primary.main }}
        >
          Dashboard
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 700, color: theme.palette.primary.main }}
        >
          Última atualização:
          {topProducts?.lastRefresh
            ? new Date(topProducts.lastRefresh).toLocaleString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })
            : "—"}
        </Typography>
      </Stack>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        flexWrap="wrap"
      >
        {ordersStatus?.data?.map((item) => (
          <Paper
            key={item.status}
            sx={{
              p: 2,
              minWidth: 140,
              bgcolor: getOrderStatusColor(item.status),
              flex: 1,
              borderRadius: 2,
              boxShadow: 3,
              textAlign: "center",
              transition: "transform 0.2s",
              "&:hover": { transform: "scale(1.05)" },
            }}
          >
            <Typography
              variant="body2"
              sx={{ color: "#fff", fontWeight: "bold", mb: 1 }}
            >
              {getOrderStatusDisplay(item.status)}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 600, color: "#fff" }}>
              {item.count}
            </Typography>
          </Paper>
        ))}
      </Stack>

      <Paper sx={{ p: 3, borderRadius: 2, boxShadow: 3 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, mb: 2, color: theme.palette.text.primary }}
        >
          Produtos mais vendidos
        </Typography>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={productsData}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: "none",
                boxShadow: theme.shadows[3],
              }}
            />
            <Bar
              dataKey="total"
              fill={theme.palette.primary.main}
              radius={[4, 4, 0, 0]}
              barSize={30}
            />
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    </Stack>
  );
};
