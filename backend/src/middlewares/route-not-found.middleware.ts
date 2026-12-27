import type { RequestHandler } from "express";
import { NotFoundError } from "#/errors/not-found.error";

export const routeNotFound: RequestHandler = (req, res, next) => {
  throw new NotFoundError(`Rota ${req.method} ${req.url} não encontrada`);
};
