import {
  Box,
  Button,
  Typography,
  Container,
  Stack,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { useState } from "react";
import { Eye, EyeOff, TruckElectric } from "lucide-react";
import { TextFormField } from "@/components/forms/fields/TextFormField";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Stack
          sx={{
            p: 4,
            width: "100%",
            background: "var(--bg-secondary)",
            borderRadius: 2,
            gap: 2,
          }}
        >
          <div style={{textAlign: 'center', alignContent: 'center'}}>
          <TruckElectric size={90}/>

          </div>
          <Typography variant="h5" component="h1" textAlign="center">
            FastMeals
          </Typography>

          <Typography variant="caption" textAlign="center">
            Sistema de gerenciamento de pedidos
          </Typography>

          <TextFormField
            label="Email"
            name="email"
            type="email"
            variant="outlined"
            fullWidth
          />

          <TextFormField
            label="Senha"
            name="password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={togglePassword}
                    onMouseDown={(e) => e.preventDefault()}
                    edge="end"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Acessar
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
