'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { getTestAttemptReview, TestAttemptReview, ReviewQuestion } from '@/lib/api';

function QuestionCard({ q, index }: { q: ReviewQuestion; index: number }) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className={`rounded-2xl border p-5 ${q.is_correct ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono text-gray-500">Q{index + 1}</span>
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${q.is_correct ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
            {q.is_correct ? (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Correct
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Incorrect
              </>
            )}
          </span>
        </div>
        <span className="text-xs text-gray-500 flex-shrink-0">{q.marks_awarded}/{q.marks} marks</span>
      </div>

      {/* Question text */}
      <p className="text-gray-900 font-medium text-sm leading-snug mb-4">{q.question_text}</p>

      {/* Options */}
      <div className="space-y-2">
        {q.options.map((opt) => {
          let style = 'bg-white border-gray-200 text-gray-600';
          if (opt.is_correct && opt.was_selected) style = 'bg-emerald-100 border-emerald-400 text-emerald-800';
          else if (opt.is_correct && !opt.was_selected) style = 'bg-emerald-50 border-emerald-300 text-emerald-700';
          else if (!opt.is_correct && opt.was_selected) style = 'bg-red-100 border-red-400 text-red-800';

          return (
            <div key={opt.id} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border text-sm ${style}`}>
              {/* Icon */}
              <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                {opt.is_correct && opt.was_selected && (
                  <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {opt.is_correct && !opt.was_selected && (
                  <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {!opt.is_correct && opt.was_selected && (
                  <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                {!opt.is_correct && !opt.was_selected && (
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-300" />
                )}
              </span>
              <span className="flex-1">{opt.option_text}</span>
              {opt.was_selected && !opt.is_correct && (
                <span className="text-xs text-red-500 flex-shrink-0">Your answer</span>
              )}
              {opt.is_correct && !opt.was_selected && (
                <span className="text-xs text-emerald-600 flex-shrink-0">Correct answer</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Hint */}
      {q.hint && (
        <div className="mt-4">
          {!showHint ? (
            <button
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1.5 text-xs text-amber-600 hover:text-amber-700 font-medium transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Show Hint
            </button>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
              <p className="text-xs font-semibold text-amber-700 mb-1 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Hint
              </p>
              <p className="text-sm text-amber-800">{q.hint}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TestReviewPageContent() {
  const searchParams = useSearchParams();
  const testId = searchParams.get('id') ?? '';
  const attemptId = searchParams.get('attemptId');

  const [review, setReview] = useState<TestAttemptReview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect'>('all');

  useEffect(() => {
    if (!attemptId) {
      setError('No attempt ID provided.');
      setLoading(false);
      return;
    }
    getTestAttemptReview(testId, attemptId)
      .then((res) => setReview(res.data))
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load review'))
      .finally(() => setLoading(false));
  }, [testId, attemptId]);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center">
          <svg className="animate-spin w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      </ProtectedRoute>
    );
  }

  if (error || !review) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center">
            <p className="text-red-500 mb-4">{error || 'Review not available.'}</p>
            <Link href={`/tests/result?id=${testId}`} className="text-emerald-600 hover:underline text-sm">Back to Result</Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const filteredQuestions = review.questions.filter((q) => {
    if (filter === 'correct') return q.is_correct;
    if (filter === 'incorrect') return !q.is_correct;
    return true;
  });

  const minutes = review.time_taken_seconds ? Math.floor(review.time_taken_seconds / 60) : 0;
  const seconds = review.time_taken_seconds ? review.time_taken_seconds % 60 : 0;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <header className="bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
            <Link href={`/tests/result?id=${testId}`} className="text-gray-500 hover:text-emerald-600 transition-colors inline-flex items-center gap-2 text-sm flex-shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Result
            </Link>
            <h1 className="text-sm font-semibold text-gray-800 truncate">{review.test_name} — Review</h1>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
          {/* Summary bar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div>
              <div className="text-xl font-bold text-gray-900">{review.percentage.toFixed(1)}%</div>
              <div className="text-xs text-gray-500 mt-0.5">Score</div>
            </div>
            <div>
              <div className="text-xl font-bold text-emerald-600">{review.correct_answers}</div>
              <div className="text-xs text-gray-500 mt-0.5">Correct</div>
            </div>
            <div>
              <div className="text-xl font-bold text-red-500">{review.wrong_answers}</div>
              <div className="text-xs text-gray-500 mt-0.5">Incorrect</div>
            </div>
            <div>
              <div className="text-xl font-bold text-gray-700">{minutes}m {seconds}s</div>
              <div className="text-xs text-gray-500 mt-0.5">Time</div>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2">
            {(['all', 'correct', 'incorrect'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                  filter === f
                    ? f === 'correct' ? 'bg-emerald-600 text-white' : f === 'incorrect' ? 'bg-red-500 text-white' : 'bg-gray-800 text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {f === 'all' ? `All (${review.questions.length})` : f === 'correct' ? `Correct (${review.correct_answers})` : `Incorrect (${review.wrong_answers})`}
              </button>
            ))}
          </div>

          {/* Question cards */}
          <div className="space-y-4">
            {filteredQuestions.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-500 text-sm">
                No questions in this category.
              </div>
            ) : (
              filteredQuestions.map((q, i) => (
                <QuestionCard key={q.question_id} q={q} index={review.questions.indexOf(q)} />
              ))
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

export default function TestReviewPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50" />}>
      <TestReviewPageContent />
    </Suspense>
  );
}
