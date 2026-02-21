import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createProductSchema } from "./schema.js";

export const productsRouter = new Hono()
  .get("/", (c) => {
    return c.json({ message: "Get All Products" });
  })
  .get("/:id", (c) => {
    const id = c.req.param("id");
    return c.json({ message: `Get single product ${id}` });
  })
  .post("/", zValidator("json", createProductSchema), (c) => {
    const body = c.req.valid("json");

    return c.json({ message: "wakwa", body });
  });
