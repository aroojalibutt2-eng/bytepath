/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Course {
  id: string;
  title: string;
  description: string;
  badgeIcon: string; // Lucide icon string
  level: "Beginner" | "Intermediate" | "Advanced"; // String ki jagah strict types kr di hain
  popular?: boolean;
  totalLessons: number;
  enrolledStudents: string; // E.g., "1.2k" for display
  enrolledCount?: number;   // Improvement: Numeric count sorting/filtering ky liye
  comingSoon?: boolean;
  progressPercent: number;
  status: "active" | "coming_soon" | "locked";
}

export interface Lesson {
  id: string;
  courseId: string; // Improvement: Pata chal sakay yeh lesson kis course ka ha
  number: string;
  title: string;
  conceptIntro: string;
  creatingVariablesIntro: string;
  exampleCode: string;
  exampleOutput: string;
  proTip: string;
  previousLessonId: string | null;
  nextLessonId: string | null;
}

export interface QuizQuestion {
  id: string;
  lessonId?: string; // Improvement: Pata chal sakay yeh quiz kis lesson ka ha
  number: number;
  total: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanationSuccess: string;
  explanationError: string;
  hint: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  activeMembers: number;
  avatarUrl: string;
}

export interface Badge {
  id: string;
  title: string;
  icon: string; // Lucide icon
  colorClass: string;
  unlocked: boolean;
}

export interface StudentProfile {
  name: string;
  email: string; // FIXED: Added missing email property
  streakDays: number;
  points: number;
  completedQuizzes: number;
  avatarUrl: string;
  currentLessonId: string;
  currentCourseId: string;
}