import z from "zod";
import { AppError } from "#/errors/app.error";

export class ValidationError extends AppError {
  declare details: Record<string, string[]>;

  constructor(
    details: z.core.$ZodIssue[],
    message = "Um ou mais campos estão inválidos",
  ) {
    const errors = details.reduce<Record<string, string[]>>(
      (acc, { path, message }) => {
        const field = path.join(".");
        acc[field] = acc[field] ?? [];
        acc[field].push(message);
        return acc;
      },
      {},
    );

    super(400, "validation", message, details);
  }
}
