/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  CheckCircle, 
  Play, 
  Lock, 
  TrendingUp,
  Award as AwardIcon,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { StudentProfile } from "../types";
import { coursesList, lessonsList } from "../data/mockData";

interface DashboardProps {
  profile: StudentProfile;
  isAuthenticated: boolean;
}
const API_URL = import.meta.env.VITE_API_URL;
export default function Dashboard({ profile: initialProfile, isAuthenticated }: DashboardProps) {
  const navigate = useNavigate();
  
  // Dynamic live profile state banayi jo database se sync hogi
  const [liveProfile, setLiveProfile] = useState<StudentProfile>(initialProfile);
  const [loading, setLoading] = useState(true);

  // FIX: Fetch live update from MongoDB when dashboard mounts
  useEffect(() => {
    const fetchLiveProgress = async () => {
      try {
        const token = localStorage.getItem("bytepath_token"); 

        // NOTE: confirm this endpoint matches your backend's actual progress route
        const response = await fetch(`${API_URL}/api/progress`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.ok) {
          const data = await response.json();

          // MongoDB ka data live state mein mapped kiya
          setLiveProfile(prev => ({
            ...prev,
            completedQuizzes: data.completedQuizIds?.length || 0,
            points: data.points || data.completedLessonIds?.length * 50 || 0,
          }));
        } else {
          console.error("Failed to fetch progress, status:", response.status);
        }
      } catch (error) {
        console.error("Error fetching database profile progress:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLiveProgress();
  }, []);

  const activeCourse = coursesList.find(c => c.id === liveProfile.currentCourseId) || coursesList[0];
  const totalTargetQuizzes = lessonsList.filter((l) => l.courseId === activeCourse?.id).length;
  const totalTargetPoints = totalTargetQuizzes * 100;

  const quizPercent = Math.min((liveProfile.completedQuizzes / totalTargetQuizzes) * 100, 100);
  const pointsPercent = Math.min((liveProfile.points / totalTargetPoints) * 100, 100);

  const progressPercent = Math.min(Math.round((liveProfile.completedQuizzes / totalTargetQuizzes) * 100), 100);
  const strokeDasharray = 339.3;
  const strokeDashoffset = strokeDasharray - (strokeDasharray * progressPercent) / 100;

  return (
    <div className="min-h-screen bg-background text-on-background pb-16 selection:bg-primary/30">
      <Navbar profile={liveProfile} courseTitle={activeCourse?.title || "My Learning Portal"} />

      <main className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-12 text-left">
        
        {/* Greeting Banner */}
        <header className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-2">
                Welcome back, {liveProfile.name}!
              </h1>
              <p className="text-on-surface-variant text-xs md:text-sm">
                {loading ? "Syncing data with server..." : "You're doing great! Keep the momentum going."}
              </p>
            </div>

            <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-wider">
              <span>Last active: Live connected</span>
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></div>
            </div>
          </div>
        </header>

        {/* Full-width content now (no sidebar) */}
        <div className="space-y-8">

          {/* Stats Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Radial Progress Chart Box */}
            <div className="bg-surface-container-low border border-outline-variant/10 rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="relative w-32 h-32 mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-surface-variant/40" cx="64" cy="64" fill="transparent" r="54" stroke="currentColor" strokeWidth="8"></circle>
                  <circle 
                    className="text-primary transition-all duration-1000 ease-out" 
                    cx="64" 
                    cy="64" 
                    fill="transparent" 
                    r="54" 
                    stroke="currentColor" 
                    strokeDasharray={strokeDasharray} 
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round" 
                    strokeWidth="8"
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-headline text-2xl font-bold text-on-surface">{progressPercent}%</span>
                </div>
              </div>
              <h4 className="font-bold text-on-surface text-sm">{activeCourse?.title || "Active Path"}</h4>
              <p className="text-[10px] text-on-surface-variant font-mono uppercase mt-1">
                {liveProfile.completedQuizzes} / {totalTargetQuizzes} Quizzes Settled
              </p>
            </div>

            {/* Stat card 2: Quizzes */}
            <div className="bg-surface-container-low border border-outline-variant/10 rounded-2xl p-6 hover:border-primary/30 transition-all text-left">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-secondary/15 rounded-lg text-secondary">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-mono text-secondary font-bold uppercase tracking-wider">+2 today</span>
              </div>
              <h4 className="text-3xl font-bold text-on-surface mb-1">{liveProfile.completedQuizzes}</h4>
              <p className="text-xs text-on-surface-variant font-medium">Quizzes Completed</p>
              <div className="mt-4 h-1 w-full bg-surface-variant/40 rounded-full overflow-hidden">
                <div className="h-full bg-secondary transition-all duration-500" style={{ width: `${quizPercent}%` }}></div>
              </div>
            </div>

            {/* Stat card 3: Total Points */}
            <div className="bg-surface-container-low border border-outline-variant/10 rounded-2xl p-6 hover:border-primary/30 transition-all text-left">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 bg-primary/15 rounded-lg text-primary">
                  <AwardIcon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">Level {Math.floor(liveProfile.points / 200) + 1}</span>
              </div>
              <h4 className="text-3xl font-bold text-on-surface mb-1">{liveProfile.points}</h4>
              <p className="text-xs text-on-surface-variant font-medium">Total Points</p>
              <div className="mt-4 h-1 w-full bg-surface-variant/40 rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all duration-500" style={{ width: `${pointsPercent}%` }}></div>
              </div>
            </div>

          </div>

          {/* Learning Roadmap Timeline (now full width) */}
          <div className="glass-panel rounded-3xl p-6 md:p-10">
            <div className="max-w-3xl mx-auto">
              <div className="mb-8 text-left">
                <h3 className="font-headline text-lg md:text-xl font-bold text-on-surface">Learning Path Timeline</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">Fundamentals of Logic and Structures</p>
              </div>

              <div className="relative pl-10 space-y-10 text-left">
                <div className="absolute left-[17px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-secondary-fixed-dim via-primary to-surface-variant/30"></div>

              {/* Node 1 */}
              <div className="relative group cursor-pointer" onClick={() => navigate("/lesson")}>
                <div className="absolute -left-[35px] top-0 w-8 h-8 rounded-full bg-secondary-fixed-dim flex items-center justify-center text-on-secondary shadow-[0_0_15px_rgba(0,223,193,0.3)] z-10">
                  <CheckCircle className="h-4.5 w-4.5 text-on-secondary fill-current" />
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-surface-variant/10 rounded-xl border border-secondary-fixed-dim/20 group-hover:bg-surface-variant/25 transition-all">
                  <div>
                    <h4 className="font-bold text-secondary-fixed-dim text-sm">Variables & Data Types</h4>
                    <p className="text-[10px] text-on-surface-variant font-mono uppercase mt-0.5">Mastered 2 days ago</p>
                  </div>
                  <span className="mt-2 sm:mt-0 px-2.5 py-1 bg-surface-container rounded text-[9px] text-on-surface-variant font-mono font-bold tracking-wider uppercase">
                    RECAP AVAILABLE
                  </span>
                </div>
              </div>

              {/* Node 2 */}
              <div className="relative group cursor-pointer" onClick={() => navigate("/lesson")}>
                <div className="absolute -left-[35px] top-0 w-8 h-8 rounded-full bg-secondary-fixed-dim flex items-center justify-center text-on-secondary shadow-[0_0_15px_rgba(0,223,193,0.3)] z-10">
                  <CheckCircle className="h-4.5 w-4.5 text-on-secondary fill-current" />
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-surface-variant/10 rounded-xl border border-secondary-fixed-dim/20 group-hover:bg-surface-variant/25 transition-all">
                  <div>
                    <h4 className="font-bold text-secondary-fixed-dim text-sm">Control Flow Blocks</h4>
                    <p className="text-[10px] text-on-surface-variant font-mono uppercase mt-0.5">Mastered 5 hours ago</p>
                  </div>
                  <span className="mt-2 sm:mt-0 px-2.5 py-1 bg-secondary/10 rounded text-[9px] text-secondary font-mono font-bold tracking-wider uppercase">
                    +50 PTS EARNED
                  </span>
                </div>
              </div>

              {/* Node 3 */}
              <div className="relative group">
                <div className="absolute -left-[35px] top-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-[0_0_15px_rgba(93,92,255,0.4)] z-10 path-node-active ring-4 ring-primary/20">
                  <Play className="h-4 w-4 text-on-primary fill-current animate-pulse" />
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-surface-variant/30 rounded-xl border border-primary/50 group-hover:bg-surface-variant/40 transition-all shadow-xl">
                  <div>
                    <h4 className="font-headline font-bold text-base md:text-lg text-on-surface">Lists and Dictionaries</h4>
                    <p className="text-xs text-on-surface-variant mt-1">Syllabus task: Learn adaptive data containers and indexing paths.</p>
                  </div>
                  <button 
                    onClick={() => navigate("/lesson")}
                    className="mt-4 sm:mt-0 px-5 py-2.5 bg-primary text-on-primary font-bold text-xs rounded-xl hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg shadow-primary/20"
                  >
                    Continue Journey
                  </button>
                </div>
              </div>

              {/* Node 4 */}
              <div className="relative group opacity-45 grayscale cursor-not-allowed">
                <div className="absolute -left-[35px] top-0 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-outline z-10">
                  <Lock className="h-4.5 w-4.5 text-outline" />
                </div>
                <div className="flex items-center justify-between p-4 bg-surface-variant/5 rounded-xl border border-outline-variant/10">
                  <div>
                    <h4 className="font-bold text-on-surface-variant text-sm">Functions and Modular Scope</h4>
                    <p className="text-[10px] text-on-surface-variant font-mono uppercase mt-0.5">Unlock by completing current container tasks</p>
                  </div>
                </div>
              </div>

            </div>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}