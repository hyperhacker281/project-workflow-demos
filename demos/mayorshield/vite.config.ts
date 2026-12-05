import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    "import.meta.env.VITE_USE_MOCKS": JSON.stringify("true"),
    "import.meta.env.VITE_SOCIAL_API": JSON.stringify("false"),
    "import.meta.env.VITE_MAIL_API": JSON.stringify("false")
  }
});
