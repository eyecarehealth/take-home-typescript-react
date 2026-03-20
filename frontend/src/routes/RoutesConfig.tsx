import { DashboardContainer, NotFound } from "@/pages";
import {
  LoginContainer,
  OrderListContaner,
  ProductListContainer,
  DeliveryPersonsListContainer,
} from "@/pages";
import { ProtectedRoute } from "./ProtectedRoute";
import { RouteObject } from "react-router";
import { PublicRoute } from "./PublicRoute";
import { OptimizeContainer } from "@/pages/optimize/OptimizeContainer";

const rolesMapper = {
  home: ["admin", "viewer"],
  pedidos: ["admin", "viewer"],
  produtos: ["admin", "viewer"],
  entregadores: ["admin"],
  otimizacao: ["admin"],
};

export const routesConfig: RouteObject[] = [
  {
    path: "/login",
    element: <PublicRoute />,
    children: [{ path: "", element: <LoginContainer /> }],
  },
  {
    handle: {
      label: "Início",
      role: rolesMapper.home,
    },
    path: "/",
    element: <ProtectedRoute roles={rolesMapper.home} />,
    children: [{ path: "/", element: <DashboardContainer />}],
  },
  {
    handle: {
      label: "Pedidos",
      role: rolesMapper.pedidos,
    },
    path: "/pedidos",
    element: <ProtectedRoute roles={rolesMapper.pedidos} />,
    children: [{ path: "", element: <OrderListContaner /> }],
  },
  {
    handle: {
      label: "Entregadores",
      role: rolesMapper.entregadores,
    },
    path: "/entregadores",
    element: <ProtectedRoute roles={rolesMapper.entregadores} />,
    children: [{ path: "", element: <DeliveryPersonsListContainer /> }],
  },
  {
    handle: {
      label: "Produtos",
      role: rolesMapper.produtos,
    },
    path: "/produtos",
    element: <ProtectedRoute roles={rolesMapper.produtos} />,
    children: [{ path: "", element: <ProductListContainer /> }],
  },
  {
    handle: {
      label: "Otimização",
      role: rolesMapper.otimizacao,
    },
    path: "/otimizacao",
    element: <ProtectedRoute roles={rolesMapper.otimizacao} />,
    children: [{ path: "", element: <OptimizeContainer /> }],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];
