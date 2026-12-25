import { z } from "zod";

// TODO: the schema for your JSON template. Example:
export const ExampleSchema = z.object({
  title: z.string(),
  tags: z.array(z.string()),
});
