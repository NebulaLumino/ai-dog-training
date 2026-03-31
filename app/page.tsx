"use client";

import { useState } from "react";

const ACCENT = "hsl(30, 70%, 55%)";

export default function DogTrainingPage() {
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [problemBehaviors, setProblemBehaviors] = useState("");
  const [trainingGoals, setTrainingGoals] = useState("");
  const [ownerExperience, setOwnerExperience] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ breed, age, problemBehaviors, trainingGoals, ownerExperience }),
      });
      const data = await res.json();
      setOutput(data.output || "No response generated.");
    } catch {
      setOutput("Error generating response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>
            Dog Training Plan Generator
          </h1>
          <p className="text-gray-400">
            Describe your dog and problem behaviors, and get a personalized training plan.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
            Your Dog&apos;s Profile
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Breed</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500 transition"
                  placeholder="e.g., Golden Retriever, mixed breed..."
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Age</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500 transition"
                  placeholder="e.g., 8 weeks, 2 years, 8 years..."
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Problem Behaviors</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500 transition resize-none"
                rows={3}
                placeholder="e.g., Pulls on leash, barks at strangers, jumping on guests, food aggression..."
                value={problemBehaviors}
                onChange={(e) => setProblemBehaviors(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Training Goals</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500 transition resize-none"
                rows={2}
                placeholder="e.g., Off-leash reliability, calm at the vet, no counter-surfing..."
                value={trainingGoals}
                onChange={(e) => setTrainingGoals(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Owner Experience Level</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500 transition resize-none"
                rows={2}
                placeholder="e.g., First dog owner, had dogs before, professional handler..."
                value={ownerExperience}
                onChange={(e) => setOwnerExperience(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Generating Training Plan..." : "Generate My Dog Training Plan"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
              Your Personalized Training Plan
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
