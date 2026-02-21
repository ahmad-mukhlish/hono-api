import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { todosRouter } from "./modules/todos/router.js";

const app = new Hono().route("/todos", todosRouter);

serve(
  {
    fetch: app.fetch,
    port: 8000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
