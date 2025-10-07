import { Router } from "express";
import { createUser, getUser, updateUser } from "../controllers/userController";

const router = Router();

router.get("/:id", getUser);
router.post("/", createUser);
router.put("/:id", updateUser);

export default router;
