/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Terminal, 
  Cpu, 
  Settings, 
  Zap, 
  Bolt, 
  ArrowRight, 
  Users, 
  Code, 
  BookOpen, 
  Award, 
  GraduationCap, 
  MessageSquareCode, 
  FolderGit2 
} from "lucide-react";
import { StudentProfile, Course } from "../types";
import { coursesList } from "../data/mockData";

interface HomeProps {
  profile: StudentProfile;
  courses?: Course[];
  isAuthenticated: boolean;
  onLogout: () => void;
}
const API_URL = import.meta.env.VITE_API_URL;
export default function Home({ profile, courses = coursesList, isAuthenticated, onLogout }: HomeProps) {
  const navigate = useNavigate();
  const handleLogout = () => {
    onLogout();
    navigate("/");
  };
return (

                <div className="min-h-screen bg-background text-on-background selection:bg-primary/30">
      {/* Dynamic Header */}
      <header className="bg-background/85 backdrop-blur-md fixed top-0 w-full z-50 border-b border-outline-variant shadow-[0_4px_30px_rgba(0,0,0,0.5)] h-16 flex justify-between items-center px-6 md:px-10">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-headline text-lg font-black text-white flex items-center gap-2.5 tracking-tighter">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <Code className="h-4.5 w-4.5 text-white" />
            </div>
            <span className="uppercase tracking-wider font-extrabold text-xs text-white">BytePath</span>
          </Link>
          <nav className="hidden md:flex gap-6 items-center">
            <Link to="/" className="text-primary border-b-2 border-primary pb-1 font-sans transition-colors">
              Courses
            </Link>
            <Link to="/dashboard" className="text-on-surface-variant hover:text-primary font-sans transition-colors">
              Student Dashboard
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {/* FIXED: Conditional rendering driven by strict authorization states instead of mock object layout */}
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <div 
                onClick={() => navigate("/dashboard")}
                className="hidden sm:flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full border border-outline-variant/30 cursor-pointer hover:bg-surface-container-high transition-all"
              >
                <Terminal className="h-4.5 w-4.5 text-primary" />
                <span className="font-mono text-[10px] text-on-surface-variant uppercase font-bold">
                  Continue: Python
                </span>
              </div>
              
              <button 
                onClick={handleLogout}
                className="text-on-surface-variant hover:text-red-400 font-mono text-xs font-semibold mr-2 cursor-pointer"
              >
                LOGOUT
              </button>

              <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/30 cursor-pointer" onClick={() => navigate("/dashboard")}>
                <img className="w-full h-full object-cover" src={profile.avatarUrl} alt={profile.name} />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-on-surface hover:text-primary transition-colors text-sm font-semibold px-3 py-1.5">
                Login
              </Link>
              <Link to="/signup" className="bg-primary text-on-primary px-4 py-1.5 rounded-lg font-bold text-sm hover:brightness-110 transition-all">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Main content body */}
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[700px] flex flex-col items-center justify-center overflow-hidden px-6 py-12">
          <div className="relative z-10 text-center max-w-4xl mx-auto space-y-6">
            {/* Tag alert */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs uppercase font-bold mb-4 animate-glow">
              <Bolt className="h-4 w-4 text-primary" />
              Accelerate Your Growth
            </div>

            {/* Display headline */}
            <h1 className="font-headline text-4xl md:text-6xl text-on-surface leading-tight font-bold tracking-tight">
              Master the Language of the Future, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                One Step at a Time.
              </span>
            </h1>

            <p className="text-sm md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              BytePath bridges the gap between novice coding and high-level software engineering. Start with variables and core data structures, compiling actual scripts alongside an advanced AI copilot.
            </p>

            {/* Dynamic Launch buttons */}
            <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => {
                  // FIXED: Reroutes anonymous matrices safely back into secure onboarding checkpoints
                  navigate(isAuthenticated ? "/lesson" : "/login");
                }}
                className="bg-primary text-on-primary hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all transform hover:-translate-y-0.5 shadow-lg cursor-pointer text-sm"
              >
                Start Your Journey with Python
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <button 
                onClick={() => navigate(isAuthenticated ? "/dashboard" : "/login")}
                className="border border-outline-variant hover:border-primary px-8 py-4 rounded-xl font-bold text-on-surface transition-all text-sm cursor-pointer"
              >
                View Learning Roadmap
              </button>
            </div>
          </div>

          {/* Interactive Path Visualizer Map - Novice to Master */}
          <div className="relative w-full max-w-5xl mt-12 flex items-center justify-between px-6 md:px-12 h-32 md:h-48 z-10">
            {/* Connecting Circuit Line */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-[2px] bg-slate-800/80 flex items-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-60 animate-pulse"></div>
            </div>

            {/* Node 1: Beginner/Novice */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center text-primary border-primary shadow-lg hover:scale-105 transition-transform">
                <GraduationCap className="h-7 w-7 text-primary" />
              </div>
              <span className="font-mono text-xs text-on-surface-variant uppercase font-bold tracking-wider">
                Novice
              </span>
            </div>

            {/* Node 2: Intermediate Developer */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-outline-variant/30 flex items-center justify-center text-outline hover:text-primary transition-colors">
                <Terminal className="h-6 w-6" />
              </div>
              <span className="font-mono text-xs text-on-surface-variant uppercase font-semibold opacity-60">
                Developer
              </span>
            </div>

            {/* Node 3: Masters Stage */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-on-primary shadow-2xl shadow-primary/40 hover:scale-105 transition-transform">
                <Award className="h-8 w-8 text-on-primary fill-current" />
              </div>
              <span className="font-mono text-xs text-primary font-bold uppercase tracking-wider">
                Master Architect
              </span>
            </div>
          </div>
        </section>

        {/* Dynamic Social features Summary */}
        <section className="py-12 bg-surface-container-low border-y border-outline-variant/10">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-surface-variant flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <MessageSquareCode className="h-6 w-6 text-primary group-hover:text-on-primary" />
              </div>
              <div className="text-left">
                <h3 className="font-headline font-bold text-lg text-on-surface mb-1">AI Tutoring</h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                  Real-time contextual code reviews, hints, and debugging assistance from ByteBot.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-surface-variant flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <Code className="h-6 w-6 text-primary group-hover:text-on-primary" />
              </div>
              <div className="text-left">
                <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Interactive Editor</h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                  Code and run programs immediately inside your browser console without complex environment setups.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-surface-variant flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <FolderGit2 className="h-6 w-6 text-primary group-hover:text-on-primary" />
              </div>
              <div className="text-left">
                <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Interactive Quizzes</h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                  Reinforce learning through interactive problem-solving challenges and dynamic explanations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Course Catalog Grid */}
        <section className="py-16 px-6 max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 text-left">
            <div>
              <h2 className="font-headline text-2xl md:text-3xl text-on-surface font-bold">
                Choose Your Starting Point
              </h2>
              <p className="text-xs md:text-sm text-on-surface-variant mt-1 leading-relaxed">
                Scalable learning paths structured from fundamental blocks to containerized backend networks.
              </p>
            </div>
            <Link to={isAuthenticated ? "/dashboard" : "/login"} className="text-primary font-bold text-sm flex items-center gap-1.5 group mt-4 sm:mt-0">
              View Python Course
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course) => {
              const isActive = course.status === "active";
              
              return (
                <div 
                  key={course.id}
                  className={`group relative p-6 rounded-2xl flex flex-col justify-between border transition-all duration-300 ${
                    isActive 
                      ? "border-outline-variant bg-surface-container-high hover:border-primary lg:col-span-2 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]" 
                      : "opacity-60 hover:opacity-90 border-outline-variant/50 bg-surface-container-low/50"
                  }`}
                >
                  {course.popular && (
                    <div className="absolute top-4 right-4 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-8">
                    {course.badgeIcon === "Terminal" && <Terminal className="h-10 w-10 text-primary mb-4" />}
                    {course.badgeIcon === "Cpu" && <Cpu className="h-10 w-10 text-outline mb-4" />}
                    {course.badgeIcon === "Settings" && <Settings className="h-10 w-10 text-outline mb-4" />}
                    {course.badgeIcon === "Zap" && <Zap className="h-10 w-10 text-outline mb-4" />}
                    
                    <h3 className="font-headline text-lg md:text-xl font-bold text-on-surface mb-2">
                      {course.title}
                    </h3>
                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed text-left">
                      {course.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-6 border-t border-outline-variant/10 pt-4">
                    <div className="flex items-center gap-1">
                      <Users className="h-4.5 w-4.5 text-outline" />
                      <span className="text-xs text-on-surface-variant font-mono">{course.enrolledStudents} learners</span>
                    </div>

                    {isActive ? (
                      <button 
                        onClick={() => navigate(isAuthenticated ? "/lesson" : "/login")}
                        className="bg-primary text-on-primary px-4 py-2 rounded-lg font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer"
                      >
                        Enroll Now
                      </button>
                    ) : (
                      <span className="text-[10px] font-mono text-secondary uppercase font-bold bg-secondary/5 px-2.5 py-1 rounded">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Call to Action banner */}
        <section className="py-12 px-6">
          <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 rounded-3xl text-center border-primary/20 relative overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full"></div>
            
            <h2 className="font-headline text-2xl md:text-3xl text-on-surface font-bold mb-4">
              Ready to commit your first line of code?
            </h2>
            <p className="text-xs md:text-sm text-on-surface-variant mb-6 max-w-xl mx-auto">
              Join 50,000+ developers building the future of software with BytePath's modern, compiler-backed curriculum.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button 
                onClick={() => navigate(isAuthenticated ? "/dashboard" : "/signup")}
                className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-all cursor-pointer"
              >
                {isAuthenticated ? "Go to Dashboard" : "Get Started Free"}
              </button>
              <button 
                onClick={() => navigate(isAuthenticated ? "/dashboard" : "/login")}
                className="bg-surface-variant/40 text-on-surface px-8 py-3 rounded-xl font-bold text-sm border border-outline-variant/20 hover:border-primary/50 transition-all cursor-pointer"
              >
                Explore Syllabus
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Modern Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant/10 pt-12 pb-6 text-left">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <span className="font-headline text-xl text-primary font-bold">BytePath</span>
              <p className="mt-4 text-xs md:text-sm text-on-surface-variant leading-relaxed max-w-sm">
                Empowering the next generation of software engineers through interactive compiling exercises, logical path structures, and deep conceptual AI models.
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs text-on-surface font-bold uppercase tracking-wider mb-4">Navigation</h4>
              <ul className="space-y-2 text-xs text-on-surface-variant">
                <li><Link to="/" className="hover:text-primary transition-colors">Courses</Link></li>
                <li><Link to="/dashboard" className="hover:text-primary transition-colors">Roadmaps</Link></li>
                <li><Link to="/dashboard" className="hover:text-primary transition-colors">Study Groups</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs text-on-surface font-bold uppercase tracking-wider mb-4">Engineering</h4>
              <ul className="space-y-2 text-xs text-on-surface-variant">
                <li><span className="opacity-60">Compiler Docs</span></li>
                <li><span className="opacity-60">Open Sandbox</span></li>
                <li><span className="opacity-60">Antigravity API</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-outline-variant/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-on-surface-variant">
            <span>© 2026 BytePath Inc. Built for the future of engineering.</span>
            <div className="flex gap-6">
              <span className="hover:text-primary cursor-pointer">Privacy Policy</span>
              <span className="hover:text-primary cursor-pointer">Terms of Service</span>
              <span className="hover:text-primary cursor-pointer">Cookie Settings</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}