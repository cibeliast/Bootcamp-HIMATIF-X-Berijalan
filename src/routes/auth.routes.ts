import { Router } from "express";
import { CLogin } from "../controllers/auth.controller.js";
import { CCreateAdmin } from "../controllers/admin.controller.js";
import { MValidate } from "../middleware/validate.middleware.js";
import { createAdminSchema } from "../validations/admin.validation.js";
import { CUpdateAdmin } from "../controllers/admin.controller.js";
import { CDeleteAdmin } from "../controllers/admin.controller.js";

const router = Router();

router.post("/login", CLogin);

router.post("/create", MValidate(createAdminSchema), CCreateAdmin);

router.put("/update/:id", CUpdateAdmin);

router.delete("/delete/:id", CDeleteAdmin);

export default router;