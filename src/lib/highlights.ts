import { z } from "zod";

export const highlightList = z.array(z.object({
  product: z.enum(["codstats", "cleo"]),
  message: z.string().min(1).max(160),
})).max(2);

export type Highlight = z.infer<typeof highlightList>[number];
