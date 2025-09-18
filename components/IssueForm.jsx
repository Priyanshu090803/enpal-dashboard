"use client";

import { useState } from "react";

export default function IssueForm() {
  const [issue, setIssue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    try {
      const res = await fetch("/api/issues", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description: issue }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      setSubmitted(true);
      setIssue(""); // Clear textarea
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-green-50 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-green-900 mb-4">Report a Problem</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          placeholder="Describe your issue..."
          required
          className="w-full p-3 border border-green-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-300"
          rows={5}
        />
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition"
        >
          Submit Issue
        </button>

        {submitted && (
          <p className="text-green-800 mt-4 font-medium">
            ✅ Issue submitted successfully!
          </p>
        )}

        {error && (
          <p className="text-red-600 mt-4 font-medium">
            ❌ {error}
          </p>
        )}
      </form>
    </div>
  );
}
