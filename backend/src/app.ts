import express from "express";
import cors from "cors";

import { corsOptions } from "#/config/cors";
import { router } from "#/routes/index";
import { routeNotFound } from "#/middlewares/route-not-found.middleware";
import { errorHandler } from "#/middlewares/error-handler.middleware";

export const app = express();

app.use(express.json());
app.use(cors(corsOptions));

app.use(router);

app.use(routeNotFound);
app.use(errorHandler);
