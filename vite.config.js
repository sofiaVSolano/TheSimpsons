import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Todo lo que empiece por simpson se reenvia
      "/simpson-cdn": {

        target: "https://thesimpsonsapi.com",
        changeOrigin: true, //finge que el origen es el destino
        secure: true, //permite https
        rewrite: (p) => p.replace(/^\/simpson-cdn/, "") // quita el prefijo del path ¿?
      },
    },
  },
});