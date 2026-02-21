import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { productsRouter } from "./modules/products/router.js";

const app = new Hono().route("/products", productsRouter);

serve(
  {
    fetch: app.fetch,
    port: 8000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
