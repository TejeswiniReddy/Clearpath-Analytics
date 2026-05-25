'use client';
// src/components/AIQueryBar.tsx

import { useState, KeyboardEvent } from 'react';
import type { QueryResponse } from '@/lib/types';

const SUGGESTED_QUERIES = [
  'Admissions by diagnosis breakdown',
  'Which counselor has the best outcomes?',
  'Avg LOS by insurance type',
  'What are the main readmission risk factors?',
];

export function AIQueryBar() {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState<QueryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runQuery() {
    const q = question.trim();
    if (!q || loading) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data: QueryResponse = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') runQuery();
  }

  function fillSuggestion(q: string) {
    setQuestion(q);
  }

  return (
    <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-5 mb-6">
      <p className="text-xs text-emerald-600 font-medium mb-2 flex items-center gap-1.5">
        <span>✦</span>
        AI query — ask anything about this facility&apos;s data
      </p>

      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. How many dual-diagnosis patients were admitted in Q1?"
          className="flex-1 h-10 px-3 text-sm border border-gray-200 dark:border-zinc-700 rounded-lg bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          disabled={loading}
        />
        <button
          onClick={runQuery}
          disabled={loading || !question.trim()}
          className="px-4 h-10 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
        >
          {loading ? 'Thinking...' : 'Ask →'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUGGESTED_QUERIES.map((q) => (
          <button
            key={q}
            onClick={() => fillSuggestion(q)}
            className="text-xs px-3 py-1.5 rounded-full border border-gray-200 dark:border-zinc-700 text-gray-500 hover:border-emerald-500 hover:text-emerald-600 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {error && (
        <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-sm text-red-600">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-3 p-4 bg-gray-50 dark:bg-zinc-800 rounded-lg">
          <p className="text-xs text-emerald-600 font-medium mb-2">ClearPath AI</p>
          <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{result.answer}</p>
        </div>
      )}
    </div>
  );
}
