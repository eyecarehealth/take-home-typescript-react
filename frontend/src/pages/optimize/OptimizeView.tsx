import { OptimizeAssignmentResponse } from "@/services/reports";
import { Button, Stack, Typography, Paper } from "@mui/material";
import { ReadyOrdersContainer } from "./readOrderView/ReadyOrdersContainer";

interface OptimizeViewProps {
  onOptimize: () => void;
  loading: boolean;
  result: OptimizeAssignmentResponse | null;
}

export const OptimizeView = ({ onOptimize, loading, result }: OptimizeViewProps) => {
  return (
    <Stack spacing={3}>
      <Typography variant="h4" fontWeight="bold">Otimização de Entregas</Typography>
      <Typography variant="subtitle2">Tela exclusiva para administradores.</Typography>
      <ReadyOrdersContainer />

      <Button sx={{width: '300px'}} variant="contained" color="primary" onClick={onOptimize} disabled={loading}>
        {loading ? "Carregando..." : "Otimizar Entregas"}
      </Button>

      {result && (
        <Stack spacing={2}>
          <Typography>
            Distância Total: {result.totalDistanceKm} km
          </Typography>

          <Typography>
            Tempo de execução: {result.executionTimeMs} ms
          </Typography>

          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Atribuições</Typography>
            <Typography variant="caption">Quantidade: {result?.assignments?.length} </Typography>

            {result.assignments.map((a) => (
              <Typography key={a.orderId}>
                Pedido {a.orderId} → {a.deliveryPersonName} (
                {a.estimatedDistanceKm} km)
              </Typography>
            ))}
          </Paper>

          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Não atribuídos </Typography>
            <Typography variant="caption">Quantidade: {result?.unassigned?.length} </Typography>

            {result.unassigned.map((u) => (
              <Typography key={u.orderId}>
                Pedido {u.orderId} - {u.reason}
              </Typography>
            ))}
            
          </Paper>
        </Stack>
      )}
    </Stack>
  );
};