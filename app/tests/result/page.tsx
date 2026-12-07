'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { TestAttemptResult } from '@/lib/api';

function TestResultPageContent() {
  const searchParams = useSearchParams();
  const testId = searchParams.get('id') ?? '';
  const [result, setResult] = useState<TestAttemptResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(`test_result_${testId}`);
    if (stored) {
      try { setResult(JSON.parse(stored)); } catch { /* ignore */ }
    }
  }, [testId]);

  if (!result) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center">
            <p className="text-gray-600 mb-4">No result found. Please take the test first.</p>
            <Link href="/tests" className="text-emerald-600 hover:underline text-sm">Go to Tests</Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const minutes = Math.floor(result.time_taken_seconds / 60);
  const seconds = result.time_taken_seconds % 60;
  const timeStr = `${minutes}m ${seconds}s`;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <header className="bg-white/80 backdrop-blur border-b border-gray-200">
          <div className="max-w-3xl mx-auto px-4 py-4">
            <Link href="/tests" className="text-gray-500 hover:text-emerald-600 transition-colors inline-flex items-center gap-2 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Tests
            </Link>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
          {/* Result card */}
          <div className={`rounded-2xl shadow-sm border p-6 text-center ${result.is_passed ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${result.is_passed ? 'bg-emerald-100' : 'bg-red-100'}`}>
              {result.is_passed ? (
                <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{result.test_name}</h1>
            <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${result.is_passed ? 'bg-emerald-200 text-emerald-800' : 'bg-red-200 text-red-800'}`}>
              {result.is_passed ? 'Passed' : 'Failed'}
            </span>
            <div className="text-5xl font-bold text-gray-900 mb-1">{result.percentage.toFixed(1)}%</div>
            <p className="text-gray-600">{result.marks_obtained} / {result.marks_obtained / (result.percentage / 100) | 0} marks</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Correct', value: result.correct_answers, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Wrong', value: result.wrong_answers, color: 'text-red-500', bg: 'bg-red-50' },
              { label: 'Attempted', value: result.questions_attempted, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Time Taken', value: timeStr, color: 'text-gray-700', bg: 'bg-gray-50' },
            ].map((stat) => (
              <div key={stat.label} className={`${stat.bg} rounded-xl p-4 text-center`}>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <div className="flex gap-3">
              <Link
                href={`/tests/review?id=${testId}&attemptId=${result.id}`}
                className="flex-1 py-3 text-center bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                Review Answers
              </Link>
              <Link
                href={`/tests/leaderboard?id=${testId}`}
                className="flex-1 py-3 text-center bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Leaderboard
              </Link>
            </div>
            <div className="flex gap-3">
              <Link href="/tests" className="flex-1 py-3 text-center bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:border-emerald-300 hover:text-emerald-700 transition-colors text-sm">
                All Tests
              </Link>
              <Link href="/dashboard" className="flex-1 py-3 text-center bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors text-sm">
                Dashboard
              </Link>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

export default function TestResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50" />}>
      <TestResultPageContent />
    </Suspense>
  );
}
