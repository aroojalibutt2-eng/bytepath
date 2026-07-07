/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, LogOut, Code } from "lucide-react";
import { StudentProfile } from "../types";
const API_URL = import.meta.env.VITE_API_URL;

interface NavbarProps {
  profile: StudentProfile;
  courseTitle?: string;
  lessonTitle?: string;
  onLogout?: () => void;
}

export default function Navbar({ profile, courseTitle, lessonTitle, onLogout }: NavbarProps) {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/85 backdrop-blur-md border-b border-outline-variant shadow-[0_4px_30px_rgba(0,0,0,0.5)] h-16 flex justify-between items-center px-4 md:px-10">
      {/* Left side: Logo and dynamic breadcrumbs */}
      <div className="flex items-center gap-6">
        <Link to="/" className="font-headline text-lg font-black text-white flex items-center gap-2.5 tracking-tighter">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Code className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="uppercase tracking-wider font-extrabold text-xs text-white">BytePath</span>
        </Link>
        
        {courseTitle && (
          <div className="hidden md:flex items-center gap-2 border-l border-outline-variant pl-6 text-sm">
            <span 
              className="text-on-surface-variant font-medium cursor-pointer hover:text-primary transition-colors" 
              onClick={() => navigate("/dashboard")}
            >
              {courseTitle}
            </span>
            {lessonTitle && (
              <>
                <ChevronRight className="h-4 w-4 text-outline" />
                <span className="text-primary font-bold">{lessonTitle}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Right side: Profile */}
      <div className="flex items-center gap-4">
        {/* Profile Avatar / Log Out */}
        <div className="flex items-center gap-3 pl-4">
          <Link to="/dashboard" className="h-8 w-8 rounded-full overflow-hidden border border-primary/30 hover:border-primary transition-all">
            <img 
              className="w-full h-full object-cover" 
              src={profile.avatarUrl} 
              alt={profile.name} 
            />
          </Link>
          
          {onLogout && (
            <button 
              onClick={onLogout}
              className="p-1 text-on-surface-variant hover:text-red-400 transition-colors rounded-lg hover:bg-surface-variant/20"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}