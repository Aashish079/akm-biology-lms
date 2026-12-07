'use client';

import { Suspense, useEffect, useState, useCallback, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { getTestForStudent, submitTest, MCQTestDetail, TestQuestion } from '@/lib/api';

function TakeTestPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const testId = searchParams.get('id') ?? '';

  const [test, setTest] = useState<MCQTestDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [started, setStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // answers: question_id -> selected option ids
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  // Timer
  const [secondsLeft, setSecondsLeft] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const hasAutoSubmitted = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await getTestForStudent(testId);
        setTest(res.data);
        setSecondsLeft(res.data.time_minutes * 60);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load test');
      } finally {
        setLoading(false);
      }
    })();
  }, [testId]);

  const handleSubmit = useCallback(async (auto = false) => {
    if (hasAutoSubmitted.current) return;
    hasAutoSubmitted.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
    setSubmitting(true);
    try {
      const payload = Object.entries(answers).map(([qId, optIds]) => ({
        question_id: qId,
        selected_option_ids: optIds,
      }));
      const res = await submitTest(testId, payload);
      sessionStorage.setItem(`test_result_${testId}`, JSON.stringify(res.data));
      router.replace(`/tests/result?id=${testId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed');
      hasAutoSubmitted.current = false;
      setSubmitting(false);
    }
  }, [answers, testId, router]);

  // Start timer when test starts
  useEffect(() => {
    if (!started || !test) return;
    timerRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current!);
          if (!hasAutoSubmitted.current) handleSubmit(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [started, test, handleSubmit]);

  const toggleOption = (question: TestQuestion, optionId: string) => {
    setAnswers((prev) => {
      const current = prev[question.id] || [];
      if (question.is_multiple_choice) {
        return {
          ...prev,
          [question.id]: current.includes(optionId)
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        };
      } else {
        return { ...prev, [question.id]: [optionId] };
      }
    });
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = test?.questions.length ?? 0;
  const isWarning = secondsLeft <= 60 && secondsLeft > 0;

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center">
          <svg className="animate-spin w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      </ProtectedRoute>
    );
  }

  if (error || !test) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center">
            <p className="text-red-600 mb-4">{error || 'Test not found'}</p>
            <Link href="/tests" className="text-emerald-600 hover:underline text-sm">Back to Tests</Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  // Pre-start screen
  if (!started) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 max-w-md w-full">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">{test.name}</h1>
              {test.description && <p className="text-gray-500 text-sm">{test.description}</p>}
            </div>
            <div className="bg-gray-50 rounded-xl p-4 space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Questions</span>
                <span className="font-medium text-gray-900">{test.no_of_questions}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Marks</span>
                <span className="font-medium text-gray-900">{test.full_marks}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Pass Marks</span>
                <span className="font-medium text-gray-900">{test.pass_marks}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Time Limit</span>
                <span className="font-medium text-gray-900">{test.time_minutes} minutes</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 text-center mb-4">The timer starts when you click Start. Answer all questions before time runs out.</p>
            <button
              onClick={() => setStarted(true)}
              className="w-full py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
            >
              Start Test
            </button>
            <Link href="/tests" className="block text-center text-sm text-gray-500 hover:text-gray-700 mt-3 transition-colors">Cancel</Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  // Test in progress
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Sticky timer bar */}
        <div className={`sticky top-0 z-50 border-b ${isWarning ? 'bg-red-600' : 'bg-emerald-600'} transition-colors`}>
          <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
            <span className="text-white text-sm font-medium truncate">{test.name}</span>
            <div className="flex items-center gap-4 flex-shrink-0">
              <span className="text-white/80 text-xs">{answeredCount}/{totalQuestions} answered</span>
              <span className={`font-mono font-bold text-lg text-white ${isWarning ? 'animate-pulse' : ''}`}>
                {formatTime(secondsLeft)}
              </span>
            </div>
          </div>
        </div>

        <main className="max-w-3xl mx-auto px-4 py-6 space-y-4 pb-32">
          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{error}</div>}

          {test.questions.map((q, qi) => {
            const selected = answers[q.id] || [];
            return (
              <div key={q.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start gap-3 mb-4">
                  <span className="w-7 h-7 bg-emerald-100 text-emerald-700 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {qi + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium leading-snug">{q.question_text}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                      <span>{q.marks} mark{q.marks !== 1 ? 's' : ''}</span>
                      {q.is_multiple_choice && <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded">Multiple correct</span>}
                    </div>
                  </div>
                </div>
                <div className="space-y-2 ml-10">
                  {q.options.map((opt) => {
                    const isSelected = selected.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleOption(q, opt.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-sm ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium'
                            : 'border-gray-100 bg-gray-50 text-gray-700 hover:border-emerald-200 hover:bg-emerald-50/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300'}`}>
                            {isSelected && (
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                          {opt.option_text}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </main>

        {/* Fixed submit bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 z-40">
          <div className="max-w-3xl mx-auto flex items-center gap-4">
            <div className="flex-1 text-sm text-gray-500">
              {answeredCount < totalQuestions && (
                <span className="text-amber-600">{totalQuestions - answeredCount} unanswered</span>
              )}
              {answeredCount === totalQuestions && (
                <span className="text-emerald-600">All questions answered</span>
              )}
            </div>
            <button
              onClick={() => handleSubmit(false)}
              disabled={submitting}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Test'}
            </button>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

export default function TakeTestPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50" />}>
      <TakeTestPageContent />
    </Suspense>
  );
}
