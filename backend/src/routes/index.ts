import { Router } from "express";

export const router = Router();

router.get("/healthz", (_, res) => res.json({ ok: true }));
