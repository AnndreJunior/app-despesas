import z from "zod";

process.loadEnvFile();

const envSchema = z
  .object({
    PORT: z.coerce.number(),
    NODE_ENV: z.enum(["development", "production"]),
    ALLOWED_ORIGINS: z
      .string()
      .optional()
      .transform((value) =>
        value
          ?.split(";")
          .map((item) => item.trim())
          .filter(Boolean),
      ),
    DATABASE_URL: z.url(),
  })
  .superRefine((data, ctx) => {
    const originsCount = data.ALLOWED_ORIGINS?.length ?? 0;

    if (data.NODE_ENV === "production" && originsCount === 0) {
      ctx.addIssue({
        code: "custom",
        message: "Defina as origins em ambiente de produção",
        path: ["ALLOWED_ORIGINS"],
      });
    }
  });

export const env = envSchema.parse(process.env);
