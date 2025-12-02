import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const apiKey = process.env.GEMINI_API_KEY!;
    const url =
      "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-001:generateContent?key=" +
      apiKey;

    const prompt = `
STRICT OUTPUT RULES:
Respond ONLY with VALID JSON.
No backticks.
No explanations.
Start with '{' and end with '}'.

User Info:
Name: ${body.name}
Age: ${body.age}
Gender: ${body.gender}
Height: ${body.height}
Weight: ${body.weight}
Goal: ${body.goal}
Level: ${body.level}
Location: ${body.location}
Diet: ${body.diet}
Notes: ${body.notes}

Return JSON in this format:
{
 "workoutPlan": [
   {
     "day": "Day 1",
     "exercises": [
       { "exercise": "Push Ups", "sets": "3", "reps": "12" }
     ]
   }
 ],
 "dietPlan": [
   {
     "meal": "Breakfast",
     "items": ["Oats", "Banana"]
   }
 ],
 "tips": "string",
 "motivation": "string"
}
`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }),
    });

    const data = await response.json();

    // -------- Extract raw text ----------
    let text = "";
    const parts = data.candidates?.[0]?.content?.parts || [];
    for (const p of parts) {
      if (p.text) text += p.text;
    }

    console.log("RAW AI TEXT:", text);

    // -------- Cleanup AI output ----------
    text = text.trim();
    text = text.replace(/```json/gi, "");
    text = text.replace(/```/g, "");

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Model returned invalid JSON");

    const parsed = JSON.parse(jsonMatch[0]);

    // -------- FIX WORKOUT EXERCISE FORMAT ----------
    if (Array.isArray(parsed.workoutPlan)) {
      parsed.workoutPlan = parsed.workoutPlan.map((day: any) => {
        if (!Array.isArray(day.exercises)) return day;

        day.exercises = day.exercises.map((ex: any) => {
          // If already structured, leave it
          if (typeof ex === "object") return ex;

          // If it's a string → convert into { exercise, sets, reps }
          return {
            exercise: ex,
            sets: "",
            reps: "",
          };
        });

        return day;
      });
    }

    // -------- FIX DIET PLAN FORMAT ----------
    if (Array.isArray(parsed.dietPlan)) {
      parsed.dietPlan = parsed.dietPlan.map((meal: any) => {
        if (!meal.items && meal.food) {
          meal.items = meal.food.split(". ").filter(Boolean);
        }
        return meal;
      });
    }

    return NextResponse.json({ result: parsed });
  } catch (error: any) {
    console.error("🔥 REST API ERROR:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}
