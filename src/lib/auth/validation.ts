
import { z } from "zod";

const emailSchema = z.email().max(254).transform(
  (value) => value.trim().toLowerCase()
);

const passwordSchema = z.string()
  .min(12, "Пароль повинен містити щонайменше 12 символів.")
  .refine(
    (value) => Buffer.byteLength(value, "utf8") <= 72,
    "Пароль занадто довгий."
  );

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1),
});
