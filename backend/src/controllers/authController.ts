/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js"; // Note: .js extension is required when using "type": "module" in TS node runtimes

// REGISTER / SIGNUP CONTROLLER
export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: "User already exists with this email address." });
      return;
    }

    // 2. Hash the password for maximum security
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 3. Create and save new user record
    const newUser = new User({
      name,
      email,
      passwordHash,
    });
    await newUser.save();

    // 4. Generate dynamic verification JWT token
    const token = jwt.sign(
      { userId: newUser._id },
      process.env.JWT_SECRET || "fallback_secret_key_node",
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Registration successful!",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        points: newUser.points,
        completedQuizzes: newUser.completedQuizzes,
        streakDays: newUser.streakDays,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server fatal error during registration sequence." });
  }
};

// LOGIN / SIGNIN CONTROLLER
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // 1. Locate user credentials inside MongoDB matrix
    const user = await User.findOne({ email });
    if (!user) {
      res.status(400).json({ message: "Invalid email credentials." });
      return;
    }

    // 2. Decrypt and evaluate password matches
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid password credentials." });
      return;
    }

    // 3. Set sign-in authorization token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || "fallback_secret_key_node",
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login verified successfully.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        points: user.points,
        completedQuizzes: user.completedQuizzes,
        streakDays: user.streakDays,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server connection failure during verification routing." });
  }
};