import axios from "axios";
import { AuthAPI } from "@/services";

const apiService = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

apiService.interceptors.request.use(
  async (config) => {
    const auth = new AuthAPI().getAuth();
    config.headers.Authorization = `Bearer ${auth.accessToken}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);
apiService.interceptors.response.use(
  (response) => response,
  (error) => {
    const response = error.response;
    const status = response?.status;

    switch (status) {
      case 401:
        console.warn("Não autorizado");
        localStorage.removeItem("auth");
        if (!window.location.href.includes("login")) {
          window.location.href = "/login";
        }
        break;

      case 403:
        console.warn("Acesso negado");
        break;

      case 404:
        console.warn("Não encontrado");
        break;

      case 500:
        console.error("Erro interno do servidor");
        break;

      default:
        console.error("Erro inesperado");
    }

    const responseDataError = response?.data?.error;

    let message =
      responseDataError?.message ??
      response?.data?.message ??
      error.message ??
      "Ocorreu um erro";

      if (responseDataError?.details?.length > 0) {
        message = `${message}: ${responseDataError?.details.map((item: {message: string }) => item.message)?.join(", ")}`
      }

    return Promise.reject({ message });
  },
);
export default apiService;
