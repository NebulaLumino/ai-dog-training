import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { breed, age, problemBehaviors, trainingGoals, ownerExperience } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = `You are an expert dog trainer and canine behaviorist. Based on the provided information, generate a comprehensive, personalized dog training plan that includes:

1. **Behavior Correction Plan** — specific, step-by-step techniques for each problem behavior listed, using evidence-based positive reinforcement methods
2. **Weekly Training Schedule** — a structured weekly schedule with session duration, skills to practice, and realistic expectations for progress
3. **Breed-Specific Considerations** — notes on the breed's natural instincts, energy levels, and temperamental traits that affect training approach
4. **Age-Appropriate Modifications** — adjustments based on whether the dog is a puppy, adult, or senior
5. **Troubleshooting Guide** — common setbacks and how to handle plateaus, regressions, and frustration
6. **Reward & Motivation Strategy** — food vs toy vs praise-based approaches suited to this dog
7. **Milestone Timeline** — realistic milestones at 2-week intervals over a 12-week period

Use warm, encouraging language. Be specific with commands and techniques. Always prioritize force-free, science-based methods.`;

    const userPrompt = `Breed: ${breed}
Age: ${age}
Problem Behaviors: ${problemBehaviors}
Training Goals: ${trainingGoals}
Owner Experience: ${ownerExperience}`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.8,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err) {
    console.error("DeepSeek API error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
