import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from galenwu.dev/pantry/, so asset URLs need that prefix.
export default defineConfig({ base: "/pantry/", plugins: [react()] });
