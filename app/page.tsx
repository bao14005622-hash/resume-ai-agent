"use client";

import { useState } from "react";

export default function Home() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAnalyze() {
    setLoading(true);
    setResult("");

    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ resume, job }),
    });

    const data = await res.json();
    setResult(data.result);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-4xl font-bold text-center mb-6">
          AI Resume Optimizer
        </h1>

        <p className="text-center text-gray-600 mb-8">
          粘贴你的简历，输入目标岗位，获取 AI 优化建议
        </p>

        <div className="space-y-4">
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="请粘贴你的简历内容..."
            className="w-full h-48 p-4 border rounded-xl"
          />

          <input
            value={job}
            onChange={(e) => setJob(e.target.value)}
            type="text"
            placeholder="请输入目标岗位，例如：京东采销 / 咨询实习生"
            className="w-full p-4 border rounded-xl"
          />

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full bg-black text-white py-4 rounded-xl hover:opacity-80 disabled:opacity-50"
          >
            {loading ? "正在诊断中..." : "开始诊断"}
          </button>

          {result && (
            <div className="mt-6 p-5 bg-gray-50 border rounded-xl whitespace-pre-wrap leading-7">
              {result}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
