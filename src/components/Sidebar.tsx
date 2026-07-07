/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CheckCircle, Circle, Award, BookOpen, Lock } from "lucide-react";
import { Lesson } from "../types";
const API_URL = import.meta.env.VITE_API_URL;

interface SidebarProps {
  lessons: Lesson[];
  activeLessonId: string;
  completedLessonIds: string[];
  onSelectLesson: (lessonId: string) => void;
  onClaimCertificate: () => void;
  progressPercent: number;
}

export default function Sidebar({
  lessons,
  activeLessonId,
  completedLessonIds,
  onSelectLesson,
  onClaimCertificate,
  progressPercent
}: SidebarProps) {
  return (
    <aside className="h-screen w-80 fixed left-0 top-0 z-40 bg-surface-container-low flex flex-col py-6 px-4 gap-4 border-r border-outline-variant pt-20">
      {/* Sidebar Header */}
      <div className="px-2 mb-2">
        <div className="flex items-center gap-3 mb-3 p-3 bg-surface-container-high border border-outline-variant rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-mono text-[10px] text-primary uppercase tracking-widest font-semibold">The Coding Journey</p>
            <p className="text-on-surface text-sm font-bold">Course Syllabus</p>
          </div>
        </div>

        {/* Progress Tracker inside sidebar */}
        <div className="mt-4 w-full bg-surface-container-low border border-outline-variant h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-full transition-all duration-500" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        <p className="font-mono text-[10px] text-on-surface-variant mt-2 font-bold uppercase tracking-wider">
          PROGRESS: {Math.round(progressPercent)}% COMPLETED
        </p>
      </div>

      {/* Interactive Lesson List */}
      <nav className="space-y-1.5 overflow-y-auto flex-1 pr-1">
        {lessons.map((lesson) => {
          const isActive = lesson.id === activeLessonId;
          const isCompleted = completedLessonIds.includes(lesson.id);

          return (
            <div
              key={lesson.id}
              onClick={() => onSelectLesson(lesson.id)}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300 group border ${
                isActive
                  ? "bg-surface-container-highest border-primary text-white font-bold shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                  : "text-on-surface-variant bg-transparent border-transparent hover:bg-surface-container-high hover:text-white hover:border-outline-variant hover:translate-x-1"
              }`}
            >
              {isCompleted ? (
                <CheckCircle className={`h-5 w-5 shrink-0 ${isActive ? "text-primary" : "text-secondary"}`} />
              ) : isActive ? (
                <Circle className="h-5 w-5 shrink-0 text-primary fill-primary/20 animate-pulse" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-outline" />
              )}
              
              <span className="flex-1 text-sm text-left truncate">{lesson.title}</span>
              
              {isCompleted && !isActive && (
                <span className="text-xs font-mono text-secondary font-bold">Done</span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Claim Certificate Action */}
      <div className="mt-auto pt-4 border-t border-outline-variant">
        <button
          onClick={onClaimCertificate}
          className="w-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface hover:text-primary py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all group cursor-pointer border border-outline-variant"
        >
          <Award className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
          Claim Certificate
        </button>
      </div>
    </aside>
  );
}
