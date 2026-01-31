import { z } from "zod";

const ConfigSchema = z.object({
  PLOI_API_TOKEN: z.string().min(1, "PLOI_API_TOKEN is required"),
});

export type Config = z.infer<typeof ConfigSchema>;

export function loadConfig(): Config {
  const result = ConfigSchema.safeParse(process.env);

  if (!result.success) {
    const errors = result.error.errors
      .map((e) => `  - ${e.path.join(".")}: ${e.message}`)
      .join("\n");
    throw new Error(`Configuration error:\n${errors}`);
  }

  return result.data;
}
