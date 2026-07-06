/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Response } from "express";
import User from "../models/User.js";
import type { AuthRequest } from "../middleware/authMiddleware.js";

// Mark a lesson as completed
export const completeLesson = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { lessonId } = req.body;
    const userId = req.userId;

    if (!lessonId) {
      res.status(400).json({ message: "lessonId is required." });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: "User not found." });
      return;
    }

    if (!user.completedLessonIds.includes(lessonId)) {
      user.completedLessonIds.push(lessonId);
      user.points += 20;
    }

    await user.save();

    res.status(200).json({
      message: "Lesson progress saved.",
      completedLessonIds: user.completedLessonIds,
      points: user.points,
    });
  } catch (error) {
    console.error("Complete Lesson Error:", error);
    res.status(500).json({ message: "Failed to save lesson progress." });
  }
};

// Mark a quiz as completed
export const completeQuiz = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { lessonId, xpEarned } = req.body;
    const userId = req.userId;

    if (!lessonId) {
      res.status(400).json({ message: "lessonId is required." });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: "User not found." });
      return;
    }

    if (!user.completedQuizIds.includes(lessonId)) {
      user.completedQuizIds.push(lessonId);
      user.completedQuizzes += 1;
      user.points += xpEarned || 0;
    }

    await user.save();

    res.status(200).json({
      message: "Quiz progress saved.",
      completedQuizIds: user.completedQuizIds,
      points: user.points,
      completedQuizzes: user.completedQuizzes,
    });
  } catch (error) {
    console.error("Complete Quiz Error:", error);
    res.status(500).json({ message: "Failed to save quiz progress." });
  }
};

// Get current user's full progress data
export const getProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    if (!user) {
      res.status(404).json({ message: "User not found." });
      return;
    }

    res.status(200).json({
      completedLessonIds: user.completedLessonIds,
      completedQuizIds: user.completedQuizIds,
      points: user.points,
      completedQuizzes: user.completedQuizzes,
    });
  } catch (error) {
    console.error("Get Progress Error:", error);
    res.status(500).json({ message: "Failed to fetch progress." });
  }
};