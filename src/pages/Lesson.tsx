/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  BookOpen, 
  Lightbulb, 
  ArrowLeft, 
  ArrowRight, 
  Award, 
  Copy, 
  Check,
  ShieldAlert,
  Bot
} from "lucide-react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import InteractiveIDE from "../components/InteractiveIDE";
import AITutorPanel from "../components/AITutorPanel";

import { StudentProfile, Lesson } from "../types";
import { lessonsList } from "../data/mockData";

interface LessonPageProps {
  profile: StudentProfile;
  isAuthenticated: boolean;
  onUpdatePoints: (points: number) => void;
  onSyncProgress: (data: { points?: number; streakDays?: number; completedQuizzes?: number }) => void;
}
const API_URL = import.meta.env.VITE_API_URL;
export default function LessonPage({ profile, isAuthenticated, onUpdatePoints, onSyncProgress }: LessonPageProps) {
  const navigate = useNavigate();
  const [lessons] = useState<Lesson[]>(lessonsList);
  const [showChatWidget, setShowChatWidget] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  // Core Progress States
  const [completedQuizIds, setCompletedQuizIds] = useState<string[]>([]);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  
  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    if (isAuthenticated) {
      return localStorage.getItem("bytepath_active_lesson") || "py-1";
    }
    return localStorage.getItem("bytepath_guest_lesson_id") || "py-1";
  });

  // FIX 1: Fetch live initial database progress from MongoDB when authenticated user enters the page
  useEffect(() => {
    const fetchLiveDatabaseProgress = async () => {
      if (isAuthenticated) {
        try {
          const token = localStorage.getItem("bytepath_token");
          const response = await fetch(`${API_URL}/api/ai/chat`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (response.ok) {
            const data = await response.json();
            // Database se actual dynamic arrays updates read karke map kardiye
            setCompletedLessonIds(data.completedLessonIds || []);
            setCompletedQuizIds(data.completedQuizIds || []);
            
            // App state sync update call
            onSyncProgress({
              points: data.points,
              streakDays: data.streak || profile.streakDays,
              completedQuizzes: data.completedQuizIds?.length || 0
            });
            return;
          }
        } catch (error) {
          console.error("Failed fetching live db configuration metrics:", error);
        }
      }
      
      // Fallback for guest profiles stream sandbox state
      const guestLessons = localStorage.getItem("bytepath_guest_completed_lessons");
      const guestQuizzes = localStorage.getItem("bytepath_guest_completed_quizzes");
      setCompletedLessonIds(guestLessons ? JSON.parse(guestLessons) : []);
      setCompletedQuizIds(guestQuizzes ? JSON.parse(guestQuizzes) : []);
    };

    fetchLiveDatabaseProgress();
  }, [isAuthenticated, activeLessonId]);

  // Save active lesson tracking
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem("bytepath_active_lesson", activeLessonId);
    } else {
      localStorage.setItem("bytepath_guest_lesson_id", activeLessonId);
    }
  }, [activeLessonId, isAuthenticated]);

  // Sync cache backups reactively without overwriting database stream updates
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem("bytepath_guest_completed_lessons", JSON.stringify(completedLessonIds));
    } else {
      localStorage.setItem("bytepath_completed_lessons", JSON.stringify(completedLessonIds));
    }
  }, [completedLessonIds, isAuthenticated]);

  const activeLesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];

  const handleSelectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeLesson.exampleCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // FIX 2: Fixed IDE complete success state management to trigger clean backend post pipelines
  const handleIDECodeSuccess = async () => {
    if (!completedLessonIds.includes(activeLesson.id)) {
      const updated = [...completedLessonIds, activeLesson.id];
      setCompletedLessonIds(updated);

      if (isAuthenticated) {
        try {
          const token = localStorage.getItem("bytepath_token");
          const response = await fetch(`${API_URL}/api/ai/chat`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ lessonId: activeLesson.id }),
          });
          if (!response.ok) {
            throw new Error("Progress sync failed");
          }
          const data = await response.json();
          
          // Sync full runtime object matrix values back to parent components
          onSyncProgress({ 
            points: data.points, 
            streakDays: data.streakDays,
            completedQuizzes: data.completedQuizIds?.length || completedQuizIds.length 
          });
        } catch (error) {
          console.error("Failed to sync lesson progress:", error);
          onUpdatePoints(20);
        }
      } else {
        onUpdatePoints(20);
      }
    }
  };

  const handlePrevLesson = () => {
    if (activeLesson.previousLessonId) {
      setActiveLessonId(activeLesson.previousLessonId);
    }
  };

  const handleNextLesson = () => {
    if (activeLesson.nextLessonId) {
      setActiveLessonId(activeLesson.nextLessonId);
    } else {
      setShowCertModal(true);
    }
  };

  const handleClaimCertificate = () => {
    setShowCertModal(true);
  };

  const progressPercent = lessons.length > 0 ? (completedLessonIds.length / lessons.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col overflow-hidden h-screen">
      <Navbar 
        profile={profile} 
        courseTitle="Python Basics" 
        lessonTitle={activeLesson.title} 
      />

      <div className="flex flex-1 pt-16 overflow-hidden relative">
        <Sidebar 
          lessons={lessons}
          activeLessonId={activeLessonId}
          completedLessonIds={completedLessonIds}
          onSelectLesson={handleSelectLesson}
          onClaimCertificate={handleClaimCertificate}
          progressPercent={progressPercent}
        />

        <main className="flex-1 overflow-y-auto lg:pl-80 lg:pr-[380px] pb-12 bg-surface-container-lowest transition-all duration-300">
          {!isAuthenticated && (
            <div className="bg-amber-500/10 border-b border-amber-500/20 text-amber-500 text-xs px-6 py-2.5 flex items-center gap-2 justify-center font-mono">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span>You are viewing in Guest Mode. Progress saves temporarily in local cache. Sign up or log in to lock it permanently.</span>
            </div>
          )}

          <div className="max-w-2xl mx-auto px-4 md:px-8 py-10">
            <header className="mb-8 text-left">
              <div className="inline-flex items-center gap-2 text-primary mb-2 bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                <BookOpen className="h-4 w-4" />
                <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                  {activeLesson.number}
                </span>
              </div>
              
              <h1 className="font-headline text-2xl md:text-4xl font-bold mb-4 text-on-surface">
                {activeLesson.title}
              </h1>
              
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                {activeLesson.conceptIntro}
              </p>
            </header>

            <div className="space-y-6 text-left">
              <section className="bg-surface-container-high border border-outline-variant p-6 rounded-2xl">
                <h2 className="text-lg md:text-xl font-headline font-semibold text-primary mb-3">
                  Core Concept: {activeLesson.title}
                </h2>
                
                <p className="text-xs md:text-sm text-on-surface-variant mb-6 leading-relaxed">
                  {activeLesson.creatingVariablesIntro || "Review the runtime execution details below to understand how these modules construct processes efficiently inside memory blocks."}
                </p>

                <div className="rounded-xl overflow-hidden bg-surface-container-lowest border border-outline-variant shadow-2xl">
                  <div className="bg-surface-container-low px-4 py-2.5 flex items-center justify-between border-b border-outline-variant">
                    <span className="text-[9px] font-mono text-on-surface-variant uppercase tracking-widest font-semibold">
                      Example Assignment
                    </span>
                    <button 
                      onClick={handleCopyCode}
                      className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      {copied ? <Check className="h-4 w-4 text-secondary" /> : <Copy className="h-4 w-4" />}
                      <span className="text-[10px] font-mono font-bold uppercase">{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <pre className="p-5 font-mono text-xs text-left leading-relaxed text-secondary-fixed-dim/90 overflow-x-auto whitespace-pre">
                    {activeLesson.exampleCode}
                  </pre>
                </div>
              </section>

              <section className="p-5 border-l-4 border-secondary bg-secondary/5 rounded-r-2xl">
                <h3 className="font-headline font-bold text-secondary mb-2 flex items-center gap-2 text-sm">
                  <Lightbulb className="h-4 w-4 text-secondary fill-secondary/20 shrink-0" />
                  Pro Tip
                </h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                  {activeLesson.proTip}
                </p>
              </section>

              <div className="flex justify-between items-center pt-8">
                <button
                  onClick={handlePrevLesson}
                  disabled={!activeLesson.previousLessonId}
                  className="flex items-center gap-1.5 text-xs md:text-sm text-on-surface-variant hover:text-primary disabled:opacity-35 transition-colors font-bold disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </button>

                {completedQuizIds.includes(activeLesson.id) ? (
                  <button
                    onClick={handleNextLesson}
                    className="bg-primary text-on-primary px-6 md:px-8 py-3 rounded-full font-bold text-xs md:text-sm flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-[0_4px_20px_rgba(6,182,212,0.3)] cursor-pointer"
                  >
                    {activeLesson.nextLessonId ? "Next Lesson" : "Finish Course"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => navigate(`/quiz/${activeLesson.id}`)}
                    className="bg-secondary text-on-secondary px-6 md:px-8 py-3 rounded-full font-bold text-xs md:text-sm flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-[0_4px_20px_rgba(6,182,212,0.3)] cursor-pointer"
                  >
                    Take Quiz
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>

        <aside className="hidden lg:flex flex-col w-[360px] border-l border-outline-variant bg-surface-container-low fixed right-0 top-0 z-30 h-screen pt-16">
          <div className="flex-1 p-3 flex flex-col min-h-0">
            <InteractiveIDE 
              key={activeLesson.id}
              initialCode={activeLesson.exampleCode} 
              expectedOutput={activeLesson.exampleOutput} 
              onCodeSuccess={handleIDECodeSuccess}
            />
          </div>
        </aside>

        <button
          onClick={() => setShowChatWidget(true)}
          className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-primary text-on-primary shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
        >
          <Bot className="h-6 w-6" />
        </button>

        {showChatWidget && (
          <div className="fixed bottom-24 right-6 z-50 w-[360px] h-[500px] bg-surface-container-low border border-outline-variant rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant shrink-0">
              <span className="font-bold text-sm text-on-surface">ByteBot AI Tutor</span>
              <button
                onClick={() => setShowChatWidget(false)}
                className="text-on-surface-variant hover:text-primary text-lg leading-none"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <AITutorPanel 
                lessonTitle={activeLesson.title} 
                quizHint={activeLesson.proTip}
                embedded={true}
              />
            </div>
          </div>
        )}
      </div>

      {showCertModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container border border-outline-variant max-w-md w-full p-6 md:p-8 rounded-3xl text-center relative shadow-2xl">
            <div className="h-16 w-16 bg-primary/10 border border-outline-variant rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
              <Award className="h-8 w-8 text-primary fill-current" />
            </div>

            <h3 className="font-headline text-xl md:text-2xl font-bold text-on-surface mb-2">
              Generate Verification Code
            </h3>
            
            <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed mb-6">
              Complete all lessons and compile the test challenges successfully to unlock your digital certificate. You have completed {completedLessonIds.length} out of {lessons.length} lessons!
            </p>

            <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant font-mono text-sm tracking-wider text-secondary mb-6">
              {progressPercent === 100 && isAuthenticated ? "CODE-BYTEPATH-SUCCESS-VERIFY" : "LOCKED: REGISTER & COMPLETE SYLLABUS FIRST"}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowCertModal(false)}
                className="flex-1 bg-surface-variant/40 text-on-surface py-2.5 rounded-xl text-xs font-bold hover:bg-surface-variant/60 transition-colors cursor-pointer"
              >
                Close
              </button>
              
              {progressPercent === 100 && isAuthenticated && (
                <button
                  onClick={() => {
                    alert("Certificate verification hash successfully copied to clipboard!");
                    setShowCertModal(false);
                  }}
                  className="flex-grow bg-primary text-on-primary py-2.5 rounded-xl text-xs font-bold hover:brightness-110 transition-all cursor-pointer"
                >
                  Copy Verification
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}