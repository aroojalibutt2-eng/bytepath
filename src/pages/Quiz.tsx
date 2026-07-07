/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Award, ArrowLeft, RotateCcw } from "lucide-react";
import Navbar from "../components/Navbar";
import { quizQuestionsList, lessonsList } from "../data/mockData";
import { StudentProfile } from "../types";

interface QuizPageProps {
  profile: StudentProfile;
  isAuthenticated: boolean;
  onUpdatePoints: (points: number) => void;
  onSyncProgress: (data: { points?: number; streakDays?: number; completedQuizzes?: number }) => void;
}
const API_URL = import.meta.env.VITE_API_URL;
export default function QuizPage({ profile, isAuthenticated, onUpdatePoints, onSyncProgress }: QuizPageProps) {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId: string }>();

  const currentLesson = lessonsList.find((l) => l.id === lessonId);
  const quizQuestions = quizQuestionsList.filter((q) => q.lessonId === lessonId);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // FIXED: Handles atomic sync states both for database pipelines and local storage fallback arrays smoothly
  const markQuizCompleted = async (xpEarned: number) => {
    if (!lessonId) return;

    const storageKey = isAuthenticated 
      ? "bytepath_completed_quizzes" 
      : "bytepath_guest_completed_quizzes";

    const saved = localStorage.getItem(storageKey);
    const completed: string[] = saved ? JSON.parse(saved) : [];
    if (!completed.includes(lessonId)) {
      localStorage.setItem(
        storageKey,
        JSON.stringify([...completed, lessonId])
      );
    }

    if (isAuthenticated) {
      const token = localStorage.getItem("bytepath_token");
      if (!token) return;

      try {
        const response = await fetch(`${API_URL}/api/ai/chat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ lessonId, xpEarned }),
        });
        if (!response.ok) {
          throw new Error("Progress sync failed");
        }
        const data = await response.json();
        
        // Dynamic backend responses metrics pass back down cleanly to parents state
        onSyncProgress({
          points: data.points,
          streakDays: data.streakDays,
          completedQuizzes: data.completedQuizzes || (completed.includes(lessonId) ? completed.length : completed.length + 1),
        });
      } catch (error) {
        console.error("Failed to sync quiz progress:", error);
        onUpdatePoints(xpEarned);
      }
      return;
    }

    // Guest mode sync processing
    onSyncProgress({
      points: profile.points + xpEarned,
      completedQuizzes: profile.completedQuizzes + 1,
    });
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;

    let nextScore = score;
    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswerIndex) {
      nextScore = score + 1;
      setScore(nextScore);
    }

    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setIsFinished(true);
      markQuizCompleted(nextScore * 20);
    }
  };

  const handleContinue = () => {
    if (currentLesson?.nextLessonId) {
      if (isAuthenticated) {
        localStorage.setItem("bytepath_active_lesson", currentLesson.nextLessonId);
      } else {
        localStorage.setItem("bytepath_guest_lesson_id", currentLesson.nextLessonId);
      }
    }
    navigate("/lesson");
  };

  if (quizQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-background text-on-background flex flex-col items-center justify-center gap-4">
        <p className="text-on-surface-variant text-sm">No quiz found for this lesson.</p>
        <button
          onClick={() => navigate("/lesson")}
          className="text-primary text-xs font-bold hover:underline"
        >
          Back to Lessons
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col pt-24 pb-12 px-4 md:px-6 overflow-y-auto">
      <Navbar profile={profile} courseTitle="Python Basics" lessonTitle={`${currentLesson?.title || ""} Quiz`} />

      <div className="max-w-2xl mx-auto w-full bg-surface-container border border-outline-variant p-6 md:p-10 rounded-3xl shadow-2xl my-auto">
        {!isFinished ? (
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-center mb-6 border-b border-outline-variant/30 pb-4 shrink-0">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </span>
              <span className="text-xs bg-secondary/10 text-secondary font-mono font-bold px-3 py-1 rounded-full">
                Score: {score * 20} XP
              </span>
            </div>

            <h2 className="text-base md:text-lg font-headline font-bold text-on-surface mb-6 text-left leading-relaxed">
              {quizQuestions[currentQuestion].question}
            </h2>

            <div className="space-y-3 flex-1">
              {quizQuestions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedAnswer(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-xs md:text-sm font-medium transition-all cursor-pointer ${
                    selectedAnswer === idx
                      ? "bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                      : "bg-surface-container-low border-outline-variant hover:bg-surface-container-high text-on-surface-variant"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-6 mt-8 border-t border-outline-variant/20 shrink-0">
              <button
                type="button"
                onClick={() => navigate("/lesson")}
                className="flex items-center gap-1 text-xs text-on-surface-variant hover:text-primary transition-colors font-bold cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Lessons
              </button>
              <button
                type="button"
                onClick={handleAnswerSubmit}
                disabled={selectedAnswer === null}
                className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold text-xs md:text-sm shadow-md disabled:opacity-40 cursor-pointer transition-all hover:scale-105 active:scale-95 text-center min-w-[120px]"
              >
                {currentQuestion + 1 === quizQuestions.length ? "Finish Quiz" : "Next Question"}
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="h-16 w-16 bg-primary/10 border border-outline-variant rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
              <Award className="h-8 w-8 text-primary fill-current" />
            </div>
            <h2 className="text-2xl font-headline font-bold text-on-surface mb-2">Quiz Completed!</h2>
            <p className="text-sm text-on-surface-variant mb-6">
              You correctly answered <span className="text-primary font-bold">{score}/{quizQuestions.length}</span> questions.
            </p>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setCurrentQuestion(0);
                  setSelectedAnswer(null);
                  setScore(0);
                  setIsFinished(false);
                }}
                className="flex-1 bg-surface-variant/40 text-on-surface py-3 rounded-xl text-xs font-bold hover:bg-surface-variant/60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" /> Retry Quiz
              </button>
              <button
                type="button"
                onClick={handleContinue}
                className="flex-1 bg-primary text-on-primary py-3 rounded-xl text-xs font-bold hover:brightness-110 transition-all shadow-lg cursor-pointer"
              >
                {currentLesson?.nextLessonId ? "Continue to Next Lesson" : "Finish Course"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}