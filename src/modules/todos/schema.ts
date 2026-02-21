import z from "zod";

export const createTodoSchema = z.object({
  title: z.string().min(8),
  value: z.string().min(8),
});
