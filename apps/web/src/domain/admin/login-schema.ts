import { z } from "zod";

export const loginBodySchema = z.object({
  password: z.string().min(1).max(200),
});
