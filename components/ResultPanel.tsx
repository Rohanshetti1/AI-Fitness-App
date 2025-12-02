"use client";

import React from "react";
import { motion } from "framer-motion";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

interface ResultPanelProps {
  result: any | null;
  dark?: boolean;
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-white/8 backdrop-blur text-white/90 border border-white/6">
      {children}
    </span>
  );
}

export default function ResultPanel({ result, dark = true }: ResultPanelProps) {
  const panelClass = dark
    ? "bg-neutral-900/50 backdrop-blur-xl border border-neutral-700 shadow-2xl rounded-2xl p-6 h-full flex flex-col"
    : "bg-white/95 border border-slate-200 shadow-lg rounded-2xl p-6 h-full flex flex-col";

  const subtitleClass = dark ? "text-neutral-300" : "text-slate-600";

  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className={panelClass}
    >
      <CardHeader className="p-0 mb-4">
        <CardTitle className="text-2xl font-semibold">AI Plan</CardTitle>
      </CardHeader>

      <CardContent className="p-0 flex-1 overflow-auto space-y-5 custom-scroll">
        {/* Top area: status + action buttons */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-neutral-400">Plan generated</p>
            <h3 className="text-xl font-semibold mt-1">Personalized Plan</h3>
            <p className={`text-sm mt-1 ${subtitleClass}`}>
              {result ? "Your plan is ready — explore below." : "No plan yet. Fill the form and click Generate."}
            </p>
          </div>

          <div className="flex gap-3 items-center">
            <Badge>Workout Plan</Badge>
            <Badge>Meal Plan</Badge>
            <Badge>Progress</Badge>
          </div>
        </div>

        {/* Main panels */}
        {!result ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-neutral-400">
              <p className="mb-3">No plan yet.</p>
              <p className="text-sm">Complete the form on the left and press Generate to see the AI plan here.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Workout Plan Card */}
            <div className="w-full">
              <div className={`rounded-lg border ${dark ? "border-neutral-700" : "border-slate-200"} p-4`}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-lg">Workout Plan</h4>
                  <div className="text-sm text-neutral-400">{result.workoutPlan?.length ?? 0} days</div>
                </div>

                <Accordion type="single" collapsible>
                  {Array.isArray(result.workoutPlan) && result.workoutPlan.length > 0 ? (
                    result.workoutPlan.map((day: any, idx: number) => (
                      <AccordionItem key={idx} value={`day-${idx}`} className="mb-3">
                        <AccordionTrigger className="flex justify-between items-center py-2 px-3 rounded-md bg-transparent hover:bg-white/2">
                          <span className="font-medium">{day.day ?? `Day ${idx + 1}`}</span>
                          <span className="text-sm text-neutral-400">{day.focus ?? ""}</span>
                        </AccordionTrigger>

                        <AccordionContent className="mt-2">
                          <div className="space-y-2">
                            {Array.isArray(day.exercises) && day.exercises.length > 0 ? (
                              day.exercises.map((ex: any, i: number) => {
                                // exercises could be string or object
                                if (typeof ex === "string") {
                                  return (
                                    <div key={i} className={`p-3 border ${dark ? "border-neutral-700" : "border-slate-200"} rounded-md`}>
                                      <p className="text-sm">{ex}</p>
                                    </div>
                                  );
                                } else {
                                  return (
                                    <div key={i} className={`p-3 border ${dark ? "border-neutral-700" : "border-slate-200"} rounded-md`}>
                                      <p className="font-semibold">{ex.exercise ?? ""}</p>
                                      {ex.sets && <p className="text-sm">Sets: {ex.sets}</p>}
                                      {ex.reps && <p className="text-sm">Reps: {ex.reps}</p>}
                                    </div>
                                  );
                                }
                              })
                            ) : (
                              <p className="text-sm text-neutral-400">No exercises listed</p>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))
                  ) : (
                    <p className="text-sm text-neutral-400">No workout plan available.</p>
                  )}
                </Accordion>
              </div>
            </div>

            {/* Diet Plan Card */}
            <div className="w-full">
              <div className={`rounded-lg border ${dark ? "border-neutral-700" : "border-slate-200"} p-4`}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-lg">Diet Plan</h4>
                  <div className="text-sm text-neutral-400">Meals</div>
                </div>

                <div className="space-y-3">
                  {Array.isArray(result.dietPlan) && result.dietPlan.length > 0 ? (
                    result.dietPlan.map((meal: any, i: number) => (
                      <div key={i} className={`p-3 border ${dark ? "border-neutral-700" : "border-slate-200"} rounded-md`}>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-semibold">{meal.meal ?? meal.title ?? `Meal ${i + 1}`}</p>
                            <p className="text-sm text-neutral-300 mt-1 whitespace-pre-line">{meal.items ? (Array.isArray(meal.items) ? meal.items.join(", ") : meal.items) : meal.food ?? ""}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-neutral-400">No diet plan available.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Tips + Motivation */}
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-4 rounded-md border ${dark ? "border-neutral-700" : "border-slate-200"}`}>
                <h5 className="font-semibold mb-2">Tips</h5>
                <p className="text-sm text-neutral-300">{result.tips ?? "No tips available."}</p>
              </div>

              <div className={`p-4 rounded-md border ${dark ? "border-neutral-700" : "border-slate-200"}`}>
                <h5 className="font-semibold mb-2">Motivation</h5>
                <p className="text-sm italic text-neutral-300">{result.motivation ?? "Stay consistent — you got this!"}</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>

      {/* Footer CTA */}
      <div className="pt-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-neutral-400">Need a tailored plan? Adjust notes & regenerate.</p>
        </div>

        <div className="flex gap-3">
          <Button
            className="bg-gradient-to-r from-slate-700/60 to-slate-900/60 text-white hover:opacity-95"
            onClick={() => {
              // small client-side helper: scroll to top of panel
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
