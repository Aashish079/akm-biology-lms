'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { getTestLeaderboard, Leaderboard, LeaderboardEntry } from '@/lib/api';

function formatTime(seconds: number | null) {
  if (seconds == null) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-400 text-yellow-900 font-bold text-sm shadow">1</span>
  );
  if (rank === 2) return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-300 text-gray-700 font-bold text-sm shadow">2</span>
  );
  if (rank === 3) return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white font-bold text-sm shadow">3</span>
  );
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-500 font-medium text-sm">{rank}</span>
  );
}

function PodiumCard({ entry, position }: { entry: LeaderboardEntry; position: 1 | 2 | 3 }) {
  const styles = {
    1: { bg: 'bg-yellow-50 border-yellow-300', label: 'text-yellow-700', icon: '🥇', height: 'h-20' },
    2: { bg: 'bg-gray-50 border-gray-300', label: 'text-gray-600', icon: '🥈', height: 'h-14' },
    3: { bg: 'bg-amber-50 border-amber-300', label: 'text-amber-700', icon: '🥉', height: 'h-10' },
  }[position];

  return (
    <div className={`flex flex-col items-center text-center px-3 py-3 rounded-2xl border ${styles.bg} min-w-0`}>
      <span className="text-2xl mb-1">{styles.icon}</span>
      <p className="text-xs font-semibold text-gray-800 truncate w-full">{entry.user_name}</p>
      <p className={`text-lg font-bold mt-0.5 ${styles.label}`}>{entry.percentage.toFixed(1)}%</p>
      <p className="text-xs text-gray-400">{entry.marks_obtained} marks</p>
    </div>
  );
}

function LeaderboardPageContent() {
  const searchParams = useSearchParams();
  const testId = searchParams.get('id') ?? '';

  const [leaderboard, setLeaderboard] = useState<Leaderboard | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('user');
      if (stored) setCurrentUserId(JSON.parse(stored).id);
    } catch { /* ignore */ }

    getTestLeaderboard(testId)
      .then((res) => setLeaderboard(res.data))
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load leaderboard'))
      .finally(() => setLoading(false));
  }, [testId]);

  const myEntry = leaderboard?.entries.find((e) => e.user_id === currentUserId) ?? null;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <header className="bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
            <Link href="/tests" className="text-gray-500 hover:text-emerald-600 transition-colors flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div className="min-w-0">
              <h1 className="text-base font-bold text-gray-900 truncate">
                {leaderboard ? leaderboard.test_name : 'Leaderboard'}
              </h1>
              <p className="text-xs text-gray-400">First-attempt scores · {leaderboard?.total_participants ?? '—'} participants</p>
            </div>
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-4 py-6 space-y-5">
          {loading && (
            <div className="flex justify-center py-20">
              <svg className="animate-spin w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{error}</div>
          )}

          {leaderboard && (
            <>
              {/* Podium — top 3 */}
              {leaderboard.entries.length >= 3 && (
                <div className="grid grid-cols-3 gap-3 items-end">
                  <PodiumCard entry={leaderboard.entries[1]} position={2} />
                  <PodiumCard entry={leaderboard.entries[0]} position={1} />
                  <PodiumCard entry={leaderboard.entries[2]} position={3} />
                </div>
              )}

              {/* My rank highlight */}
              {myEntry && (
                <div className="bg-emerald-600 rounded-2xl p-4 text-white flex items-center gap-4">
                  <RankBadge rank={myEntry.rank} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">Your rank</p>
                    <p className="text-xs text-emerald-200">{myEntry.marks_obtained} / {leaderboard.full_marks} marks · {formatTime(myEntry.time_taken_seconds)}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-2xl font-bold">{myEntry.percentage.toFixed(1)}%</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${myEntry.is_passed ? 'bg-emerald-500 text-white' : 'bg-red-400 text-white'}`}>
                      {myEntry.is_passed ? 'Passed' : 'Failed'}
                    </span>
                  </div>
                </div>
              )}

              {/* Full list */}
              {leaderboard.entries.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                  <p className="text-gray-400 text-sm">No one has taken this test yet.</p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <div className="grid grid-cols-[auto_1fr_auto_auto] gap-x-3 px-4 py-2 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    <span>Rank</span>
                    <span>Student</span>
                    <span className="text-right">Score</span>
                    <span className="text-right">Time</span>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {leaderboard.entries.map((entry) => {
                      const isMe = entry.user_id === currentUserId;
                      return (
                        <div
                          key={entry.user_id}
                          className={`grid grid-cols-[auto_1fr_auto_auto] gap-x-3 px-4 py-3 items-center transition-colors ${isMe ? 'bg-emerald-50' : 'hover:bg-gray-50'}`}
                        >
                          <RankBadge rank={entry.rank} />
                          <div className="min-w-0">
                            <p className={`text-sm font-medium truncate ${isMe ? 'text-emerald-700' : 'text-gray-800'}`}>
                              {entry.user_name}{isMe && <span className="ml-1.5 text-xs text-emerald-500 font-normal">(you)</span>}
                            </p>
                            <span className={`text-xs px-1.5 py-0.5 rounded-full ${entry.is_passed ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-500'}`}>
                              {entry.is_passed ? 'Passed' : 'Failed'}
                            </span>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-gray-900">{entry.percentage.toFixed(1)}%</p>
                            <p className="text-xs text-gray-400">{entry.marks_obtained}/{leaderboard.full_marks}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500">{formatTime(entry.time_taken_seconds)}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Info note */}
              <p className="text-center text-xs text-gray-400">
                Rankings are based on each student's first attempt only.
              </p>
            </>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}

export default function LeaderboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50" />}>
      <LeaderboardPageContent />
    </Suspense>
  );
}
