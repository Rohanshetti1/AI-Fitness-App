"use client";

import { useState } from "react";
import UserForm from "@/components/UserForm";
import ResultPanel from "@/components/ResultPanel";

export default function FitnessPage() {
  const [result, setResult] = useState<any | null>(null);
  const [dark, setDark] = useState(true);

  return (
    <div className={`
      min-h-screen w-full p-10 transition-colors duration-300
      ${dark ? "bg-gradient-to-br from-[#070707] via-[#0f0f0f] to-[#050505] text-white"
             : "bg-[url('/images/neutral-bg.png')] bg-white text-slate-900"}
    `}>
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight">AI Fitness Planner</h1>

          <div className="flex items-center gap-4">
            <span className="text-sm opacity-80">{dark ? "Dark" : "Light"} mode</span>
            <button
              onClick={() => setDark(!dark)}
              className={`
                relative inline-flex items-center h-9 w-16 rounded-full p-1 transition-colors
                ${dark ? "bg-gradient-to-r from-emerald-500 to-cyan-400" : "bg-slate-200"}
              `}
            >
              <span
                className={`
                  bg-white w-7 h-7 rounded-full shadow transform transition-transform
                  ${dark ? "translate-x-7" : "translate-x-0"}
                `}
              />
            </button>
          </div>
        </header>

       <main className="max-w-7xl mx-auto">
          {/* grid with custom column ratio (left: 42%, right: 58%) */}
          <div className="grid grid-cols-[0.42fr_0.58fr] gap-8 items-start min-h-[72vh]">
            {/* LEFT — INPUT FORM (keeps full height) */}
            <div className="h-full">
              <UserForm onResult={setResult} dark={dark} />
            </div>

            {/* RIGHT — OUTPUT PANEL (keeps full height, internal scrolling) */}
            <div className="h-full">
              <ResultPanel result={result} dark={dark} />
            </div>
          </div>
        </main>

      </div>
    </div>
  );
}
