/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from "express";
import { completeLesson, completeQuiz, getProgress } from "../controllers/progressController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/complete-lesson", authMiddleware, completeLesson);
router.post("/complete-quiz", authMiddleware, completeQuiz);
router.get("/", authMiddleware, getProgress);

export default router;