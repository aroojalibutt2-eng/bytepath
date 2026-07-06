/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from "express";
import { signup, login } from "../controllers/authController.js"; // Note: .js extension is required here as well

const router = Router();

// Endpoint paths matching your Auth panel actions
router.post("/signup", signup);
router.post("/login", login);

export default router;