import { useAuthContext } from "@/contexts";
import { useThemeContext } from "@/contexts/ThemeContext";
import { routesConfig } from "@/routes/RoutesConfig";
import { Avatar, IconButton, Stack, Typography } from "@mui/material";
import { Moon, SquareArrowRightExit, Sun } from "lucide-react";
import { Link, useLocation } from "react-router";

export const HeaderComponent = () => {
  const { mode, toggleTheme } = useThemeContext();
  const { authenticatedUser, hasPermission, logout } = useAuthContext();
  const { pathname } = useLocation();

  const menuItems = routesConfig.filter((route) => {
    return !!route.handle && hasPermission(route.handle?.role ?? []);
  });

  return (
    <Stack
      direction="row"
      alignItems="center"
      p={2}
      justifyContent="space-between"
      bgcolor="var(--bg-secondary)"
    >
      <Stack>
        <Typography variant="h5">FastMeals</Typography>
      </Stack>

      <Stack direction="row" alignItems="center" spacing={2}>
        {menuItems.map((item) => {
          const isActive = item.path === pathname;
          return (
            <Link
              style={{
                cursor: "pointer",
                textDecoration: "none",
                color: "var(--text-link)",
                fontSize: "20px",
                borderBottom: isActive
                  ? "1px solid var(--text-link)"
                  : undefined,
              }}
              to={item.path!}
              key={item.path}
            >
              {item.handle?.label}
            </Link>
          );
        })}
      </Stack>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Avatar />
        <Stack>
          <Typography variant="caption" color="var(--text-secondary)">
            {authenticatedUser?.user.email}{" "}
          </Typography>
          <Typography variant="caption" color="var(--text-secondary)">
            {authenticatedUser?.user?.role === "admin"
              ? "Administrador"
              : "Visualizador"}{" "}
          </Typography>
        </Stack>
        <IconButton onClick={toggleTheme}>
          {mode === "dark" ? <Sun /> : <Moon />}
        </IconButton>
        <IconButton onClick={logout}>
          <SquareArrowRightExit />
        </IconButton>
      </div>
    </Stack>
  );
};
