/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Play, CheckCircle2 } from "lucide-react";
declare global {
  interface Window {
    loadPyodide: (config?: { indexURL: string }) => Promise<any>;
  }
}

interface InteractiveIDEProps {
  initialCode: string;
  expectedOutput: string;
  onCodeSuccess?: () => void;
}

export default function InteractiveIDE({
  initialCode,
  expectedOutput,
  onCodeSuccess
}: InteractiveIDEProps) {
  const API_URL = import.meta.env.VITE_API_URL;
  const [code, setCode] = useState(initialCode);
  const [terminalOutput, setTerminalOutput] = useState<string>("");
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [pyodideReady, setPyodideReady] = useState(false);
  const pyodideRef = useRef<any>(null);
  // Sync state if initialCode changes
  useEffect(() => {
    setCode(initialCode);
    setTerminalOutput(`> Welcome back! Click 'RUN CODE' to execute.`);
    setHasRun(false);
  }, [initialCode]);
  useEffect(() => {
  const initPyodide = async () => {
    if (!pyodideRef.current && window.loadPyodide) {
      setTerminalOutput("> Loading Python environment... (first time only)");
      const pyodide = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.0/full/",
      });
      pyodideRef.current = pyodide;
      setPyodideReady(true);
      setTerminalOutput("> Python ready! Click 'RUN CODE' to execute.");
    }
  };
  initPyodide();
}, []);
  // Support proper indentation using the Tab key inside the editor workspace
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      // Insert 4 spaces for Pythonic standard indentation
      const newCode = code.substring(0, start) + "    " + code.substring(end);
      setCode(newCode);

      // Reset selection ranges asynchronously to prevent focus shifts
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 4;
      }, 0);
    }
  };

  const handleRunCode = async () => {
  if (!pyodideRef.current) {
    setTerminalOutput("> Python environment still loading, please wait...");
    return;
  }

  if (code.trim().length === 0) {
    setTerminalOutput(`> Error: Code workspace cannot be empty.\n\n[Process finished with exit code 1]`);
    setHasRun(true);
    return;
  }

  setIsRunning(true);
  setTerminalOutput("> Executing code...");

  try {
    const pyodide = pyodideRef.current;
    let capturedOutput = "";

    pyodide.setStdout({
      batched: (text: string) => {
        capturedOutput += text + "\n";
        setTerminalOutput((prev) => prev + text + "\n");
      },
    });

    setTerminalOutput("");
    await pyodide.runPythonAsync(code);

    const normalizedActual = capturedOutput.trim();
    const normalizedExpected = expectedOutput.trim();

    if (normalizedActual !== normalizedExpected) {
      setTerminalOutput(
        (prev) =>
          prev +
          `\n> Output mismatch.\n> Expected:\n${normalizedExpected}\n> Got:\n${normalizedActual}\n\n[Process finished with exit code 1]`
      );
      setHasRun(true);
      return;
    }

    setTerminalOutput((prev) => prev + `\n[Process finished with exit code 0]`);
    setHasRun(true);

    if (onCodeSuccess) {
      onCodeSuccess();
    }
  } catch (error: any) {
    setTerminalOutput(`> Error:\n${error.message || "Execution failed"}\n\n[Process finished with exit code 1]`);
    setHasRun(true);
  } finally {
    setIsRunning(false);
  }
};

  const lines = code.split("\n");

  return (
   <div className="flex-1 flex flex-col min-h-0 h-full bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-2xl">
      {/* IDE Header */}
      <div className="h-12 bg-surface-container-high flex items-center px-4 justify-between border-b border-outline-variant shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="font-mono text-[10px] text-on-surface uppercase tracking-wider font-semibold">
            Try it Yourself
          </span>
        </div>
        <button
  onClick={handleRunCode}
  disabled={!pyodideReady || isRunning}
  className="bg-primary hover:brightness-110 active:scale-95 text-on-primary px-3 py-1 rounded text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
>
  <Play className="h-3 w-3 fill-current" />
  {isRunning ? "RUNNING..." : "RUN CODE"}
</button>
      </div>

      {/* Code Editor Space */}
      <div className="flex-1 min-h-[120px] relative flex bg-surface-container-lowest font-mono text-sm overflow-hidden">
        {/* Line Numbers */}
        <div className="w-12 bg-surface-dim/30 border-r border-outline-variant/60 flex flex-col items-center pt-4 text-slate-600 select-none text-right pr-2 shrink-0">
          {Array.from({ length: Math.max(lines.length, 6) }).map((_, idx) => (
            <span key={idx} className="h-6 leading-6 block w-full text-[11px] font-mono text-outline/40">
              {idx + 1}
            </span>
          ))}
        </div>

        {/* Textarea Code Input */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck="false"
          className="flex-1 h-full p-4 pl-3 bg-transparent text-secondary resize-none outline-none focus:ring-0 leading-6 border-0 font-mono text-sm focus:outline-none overflow-y-auto whitespace-pre"
          placeholder="# Write your program here..."
        />
      </div>

      {/* Terminal Output Console */}
      <div className="h-40 border-t border-outline-variant bg-black/40 p-4 font-mono flex flex-col justify-start shrink-0 text-left z-10">
        <div className="flex items-center gap-2 text-on-surface-variant mb-2 shrink-0">
          <span className="text-[10px] uppercase font-bold tracking-wider text-secondary-fixed-dim">Console Output</span>
          <div className="h-px flex-grow bg-outline-variant/30"></div>
          {hasRun && (
            <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
              <CheckCircle2 className="h-3 w-3 text-emerald-400" /> Checked
            </span>
          )}
        </div>
        <div className="flex-1 overflow-y-auto text-xs leading-relaxed text-emerald-400 font-mono whitespace-pre-wrap">
          {terminalOutput}
        </div>
      </div>
    </div>
  );
}