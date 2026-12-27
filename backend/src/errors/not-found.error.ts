import { AppError } from "#/errors/app.error";

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(404, "not_found", message);
  }
}
