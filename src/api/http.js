import axios from "axios";

export const http = axios.create({

    baseURL:
        import.meta.env.VITE_SIMPSON_API_BASE || "https://thesimpsonsapi.com/api", timeout: 10000, // Si la api tarda más, axios saca un error de timeout
});

//Interceptor de respuesta

http.interceptors.response.use(
    (res) => res,
    //Caso de error
    (error) => {
        if (axios.isCancel?.(error) || error.code === "ERR_CANCELED" || error.name === "CanceledError") {
            return Promise.reject({ canceled: true });
        }

        const status = error.response?.status ?? 0; // 0 si no hay respuesta del servidor (sin conexion)

        const message = error.response?.data?.message || error.message || "Error de red";

        //rechazamos con un objeto predecible 
        return Promise.reject({ status, message })
    }
);