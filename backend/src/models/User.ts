/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  points: number;
  completedQuizzes: number;
  completedLessonIds: string[];
  completedQuizIds: string[];
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    points: { type: Number, default: 0 },
    completedQuizzes: { type: Number, default: 0 },
    completedLessonIds: { type: [String], default: [] },
    completedQuizIds: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);