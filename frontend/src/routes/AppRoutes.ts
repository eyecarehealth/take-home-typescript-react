import { useRoutes } from 'react-router-dom';
import { routesConfig } from './RoutesConfig';

export const AppRoutes = () => {
  const element = useRoutes(routesConfig);
  return element;
};