import { Router } from "express";
import userRouter from "./user";

const router = Router();

// Mount user routes at /users
router.use("/users", userRouter);

export function setRoutes(app: any) {
  app.use("/api", router);
}
