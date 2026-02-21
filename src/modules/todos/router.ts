import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createTodoSchema } from "./schema.js";
import { prisma } from "../../utils/prisma.js";

export const todosRouter = new Hono()
  .get("/", async (c) => {
    const todos = await prisma.todo.findMany();
    return c.json(todos);
  })
  .get("/:id", async (c) => {
    const id = c.req.param("id");
    const todo = await prisma.todo.findUnique({ where: { id: Number(id) } });

    if (!todo) return c.json({ message: "Data not found" }, 404);

    return c.json(todo);
  })
  .post("/", zValidator("json", createTodoSchema), async (c) => {
    const body = c.req.valid("json");
    const newTodo = await prisma.todo.create({
      data: {
        title: body.title,
        value: body.value,
      },
    });
    return c.json(newTodo, 201);
  });
