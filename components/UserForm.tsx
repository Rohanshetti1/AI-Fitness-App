"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";

interface Props {
  onResult: (data: any) => void;
  dark?: boolean;
}

export default function UserForm({ onResult, dark = true }: Props) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    height: "170",
    weight: "70",
    goal: "",
    level: "",
    location: "",
    diet: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ---------------------------
  // VALIDATION FUNCTION
  // ---------------------------
  const validateForm = () => {
    if (
      !formData.name.trim() ||
      !formData.age.trim() ||
      !formData.gender ||
      !formData.goal ||
      !formData.height.trim() ||
      !formData.weight.trim() ||
      !formData.level ||
      !formData.location ||
      !formData.diet
    ) {
      return false;
    }
    return true;
  };

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setError("");

    // If form invalid → show error
    if (!validateForm()) {
      setError("Please fill out all required fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/generatePlan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      let resultData = data.result;
      let parsed;

      if (typeof resultData === "object") {
        parsed = resultData;
      } else {
        const cleaned = resultData.trim().replace(/```json/gi, "").replace(/```/g, "");
        const match = cleaned.match(/\{[\s\S]*\}/);
        parsed = JSON.parse(match ? match[0] : cleaned);
      }

      onResult(parsed);
    } catch (err) {
      console.error(err);
      setError("Failed to generate AI plan. Try again.");
      onResult(null);
    } finally {
      setLoading(false);
    }
  };

  // -------------------------
  // PREMIUM UI CLASSES
  // -------------------------
  const cardClass = dark
    ? "bg-neutral-900/60 backdrop-blur-xl border border-neutral-700 shadow-2xl rounded-2xl p-6 flex flex-col h-full"
    : "bg-white/90 border border-slate-200 shadow-xl rounded-2xl p-6 flex flex-col h-full";

  const inputClass = dark
    ? "bg-neutral-800/60 border-neutral-700 text-white placeholder-neutral-400"
    : "bg-white border-slate-300 text-slate-900";

  const selectTrigger = dark
    ? "bg-neutral-800/60 border-neutral-700 text-white"
    : "bg-white border-slate-300 text-slate-900";

  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="h-full"
    >
      <Card className={cardClass}>
        {/* HEADER */}
        <CardHeader className="p-0 mb-4">
          <CardTitle className="text-2xl font-semibold tracking-tight">
            Tell me about you
          </CardTitle>
        </CardHeader>

        {/* CONTENT */}
        <CardContent className="p-0 flex-1 overflow-auto custom-scroll space-y-4">

          <div className="grid grid-cols-2 gap-4">

            {/* Name */}
            <div>
              <Label>Name *</Label>
              <Input
                className={`mt-1 ${inputClass}`}
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
            </div>

            {/* Age */}
            <div>
              <Label>Age *</Label>
              <Input
                className={`mt-1 ${inputClass}`}
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={(e) => handleChange("age", e.target.value)}
              />
            </div>

            {/* Gender */}
            <div>
              <Label>Gender *</Label>
              <Select onValueChange={(v) => handleChange("gender", v)}>
                <SelectTrigger className={`mt-1 rounded-md px-3 py-2 ${selectTrigger}`}>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Goal */}
            <div>
              <Label>Fitness Goal *</Label>
              <Select onValueChange={(v) => handleChange("goal", v)}>
                <SelectTrigger className={`mt-1 rounded-md px-3 py-2 ${selectTrigger}`}>
                  <SelectValue placeholder="Choose goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
                  <SelectItem value="weight_loss">Weight Loss</SelectItem>
                  <SelectItem value="general_fitness">General Fitness</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Height */}
            <div>
              <Label>Height (cm) *</Label>
              <Input
                className={`mt-1 ${inputClass}`}
                type="number"
                value={formData.height}
                onChange={(e) => handleChange("height", e.target.value)}
              />
            </div>

            {/* Weight */}
            <div>
              <Label>Weight (kg) *</Label>
              <Input
                className={`mt-1 ${inputClass}`}
                type="number"
                value={formData.weight}
                onChange={(e) => handleChange("weight", e.target.value)}
              />
            </div>

            {/* Level */}
            <div className="min-w-0">
              <Label>Fitness Level</Label>
              <Select onValueChange={(v) => handleChange("level", v)}>
                <SelectTrigger className={`mt-1 rounded-md px-3 py-2 ${selectTrigger}`}>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            <div className="min-w-0">
              <Label>Workout Location</Label>
              <Select onValueChange={(v) => handleChange("location", v)}>
                <SelectTrigger className={`mt-1 rounded-md px-3 py-2 ${selectTrigger}`}>
                  <SelectValue placeholder="Gym / Home / Outdoor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gym">Gym</SelectItem>
                  <SelectItem value="home">Home</SelectItem>
                  <SelectItem value="outdoor">Outdoor</SelectItem>
                </SelectContent>
              </Select>
            </div>


            {/* Diet */}
            <div className="col-span-2">
              <Label>Diet Preference *</Label>
              <Select onValueChange={(v) => handleChange("diet", v)}>
                <SelectTrigger className={`mt-1 rounded-md px-3 py-2 ${selectTrigger}`}>
                  <SelectValue placeholder="Select diet" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="veg">Vegetarian</SelectItem>
                  <SelectItem value="nonveg">Non-Vegetarian</SelectItem>
                  <SelectItem value="vegan">Vegan</SelectItem>
                  <SelectItem value="keto">Keto</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Notes */}
            <div className="col-span-2">
              <Label>Notes (optional)</Label>
              <Textarea
                className={`mt-1 ${inputClass}`}
                placeholder="medical notes, injuries, food preferences..."
                value={formData.notes}
                onChange={(e) => handleChange("notes", e.target.value)}
              />
            </div>

          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}
        </CardContent>

        {/* FOOTER BUTTON */}
        <div className="pt-4">
          <Button
            className={`w-full py-3 text-lg font-medium rounded-xl transition 
              ${validateForm()
                ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-black"
                : "bg-neutral-500 cursor-not-allowed text-gray-300"
              }`}
            onClick={handleSubmit}
            disabled={!validateForm() || loading}
          >
            {loading ? "Generating..." : "Generate AI Plan"}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
