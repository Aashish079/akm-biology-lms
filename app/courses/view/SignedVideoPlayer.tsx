'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { getPlaybackUrl } from '@/lib/api';

interface SignedVideoPlayerProps {
  /** LessonVideo.id (our UUID) — not the Bunny GUID, which clients never see. */
  lessonVideoId: string;
  watermarkLines: string[];
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

/**
 * Lesson video player backed by short-lived signed Bunny embed URLs.
 *
 * The iframe carries no src until the student presses Play, so merely opening a
 * course page transfers no video bytes and exposes no playable URL. Each signed
 * URL is fetched on demand and expires shortly after issue.
 */
export function SignedVideoPlayer({
  lessonVideoId,
  watermarkLines,
  isFullscreen,
  onToggleFullscreen,
}: SignedVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const expiresAtRef = useRef(0);
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Switching video invalidates the current URL — drop back to the Play gate.
  useEffect(() => {
    setSrc(null);
    setError(null);
    expiresAtRef.current = 0;
  }, [lessonVideoId]);

  const start = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { url, expires_at } = await getPlaybackUrl(lessonVideoId);
      expiresAtRef.current = expires_at;
      setSrc(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not start playback.');
    } finally {
      setLoading(false);
    }
  }, [lessonVideoId]);

  // Re-sign only when the page could actually be re-fetched — returning to a tab
  // that sat in the background past expiry. Deliberately not a timer: swapping
  // iframe.src mid-lecture reloads the player and loses playback position.
  useEffect(() => {
    if (!src) return;
    const onVisibilityChange = () => {
      if (
        document.visibilityState === 'visible' &&
        Date.now() / 1000 > expiresAtRef.current - 30
      ) {
        void start();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [src, start]);

  return (
    <div ref={containerRef} className="aspect-video bg-black relative">
      {src ? (
        <iframe
          src={src}
          title="Lesson video"
          className="w-full h-full"
          allowFullScreen
          // picture-in-picture is deliberately not granted. referrerPolicy must
          // send an origin — Bunny's allowed-domains check treats a missing
          // referrer as direct access and returns 403, so do NOT use no-referrer.
          allow="autoplay; encrypted-media; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={start}
          disabled={loading}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white disabled:opacity-70"
        >
          <span className="flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm">
            {loading ? (
              <span className="w-7 h-7 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <svg className="w-8 h-8 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </span>
          <span className="text-sm font-medium">
            {loading ? 'Preparing…' : error ?? 'Play lesson'}
          </span>
          {error && <span className="text-xs text-white/60">Tap to try again</span>}
        </button>
      )}

      <button
        type="button"
        onClick={onToggleFullscreen}
        className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-md bg-black/55 hover:bg-black/70 text-white text-xs font-medium backdrop-blur-sm transition-colors"
        title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      >
        {isFullscreen ? 'Exit Fullscreen' : 'Go Fullscreen'}
      </button>

      {/* Floating watermark. Honest about what this is: a sibling DOM node that a
          determined viewer can delete from devtools, and which is absent from any
          direct capture. It deters casual screen recording only — the real
          attribution is the server-side video_playback_grants table. */}
      {src && (
        <div
          className="absolute pointer-events-none"
          style={{
            zIndex: 10,
            color: 'rgba(255, 255, 255, 0.15)',
            fontSize: '12px',
            fontWeight: 600,
            userSelect: 'none',
            letterSpacing: '0.5px',
            animation: 'watermark-drift 30s ease-in-out infinite',
            display: 'flex',
            flexDirection: 'column',
            lineHeight: '1.6',
          }}
        >
          {watermarkLines.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      )}
    </div>
  );
}
