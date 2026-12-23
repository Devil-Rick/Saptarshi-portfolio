import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({appType:process.env.NODE_ENV==="production"?"mpa":"spa", plugins:[react()]});
