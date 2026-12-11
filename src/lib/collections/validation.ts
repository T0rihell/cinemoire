
import { z } from "zod";

export const collectionInputSchema = z.object({
  name: z.string()
    .trim()
    .min(1, "Введи назву колекції.")
    .max(100),

  description: z.string()
    .trim()
    .max(500),

  movieIds: z.array(
    z.string().min(1)
  ).max(200),
});
