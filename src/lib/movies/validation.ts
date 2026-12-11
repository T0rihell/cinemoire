
import { z } from "zod";

export const movieInputSchema = z.object({
  title: z.string().trim().min(1).max(200),

  year: z.number()
    .int()
    .min(1888)
    .max(2100),

  duration: z.number()
    .int()
    .min(1)
    .max(1440),

  poster: z.string().max(500),

  genres: z.array(
    z.string().trim().min(1).max(60)
  ).max(15),

  rating: z.number()
    .min(0)
    .max(10)
    .nullable(),

  watched: z.boolean(),

  favorite: z.boolean(),

  tmdbId: z.number()
    .int()
    .positive()
    .optional(),

  overview: z.string()
    .max(5000)
    .optional(),
});
