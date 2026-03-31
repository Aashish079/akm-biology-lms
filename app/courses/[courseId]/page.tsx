'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { getCourses, getLessons, Course, Lesson, LessonResource, getBunnyEmbedUrl, getStaticUrl } from '@/lib/api';
import { getStoredUser } from '@/lib/auth';

export default function CoursePage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const user = getStoredUser();
  const watermarkLines = [
    user?.full_name || 'User',
    user?.email || '',
    ...(user?.phone ? [user.phone] : []),
  ];

  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewingResource, setViewingResource] = useState<LessonResource | null>(null);
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isPlayerFullscreen, setIsPlayerFullscreen] = useState(false);

  useEffect(() => {
    fetchData();
  }, [courseId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [coursesRes, lessonsRes] = await Promise.all([
        getCourses(),
        getLessons(courseId),
      ]);

      const found = coursesRes.data.find((c) => c.id === courseId);
      if (found) setCourse(found);

      const lessonList = lessonsRes.data.lessons;
      setLessons(lessonList);

      // Auto-expand all topics that have sub-lessons
      setExpandedTopics(new Set(lessonList.filter((l) => l.sub_lessons.length > 0).map((l) => l.id)));

      // Select first available content: first sub-lesson or first topic
      if (lessonList.length > 0) {
        const first = lessonList[0];
        setSelectedLesson(first.sub_lessons.length > 0 ? first.sub_lessons[0] : first);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load course');
    } finally {
      setLoading(false);
    }
  };

  const selectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setSelectedVideoIndex(0);
  };

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => {
      const next = new Set(prev);
      next.has(topicId) ? next.delete(topicId) : next.add(topicId);
      return next;
    });
  };

  const closeResourceViewer = useCallback(() => setViewingResource(null), []);

  useEffect(() => {
    const onFullscreenChange = () => {
      const fullscreenElement =
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement;
      setIsPlayerFullscreen(
        fullscreenElement === playerContainerRef.current ||
        fullscreenElement === iframeRef.current,
      );
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    document.addEventListener('mozfullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
      document.removeEventListener('mozfullscreenchange', onFullscreenChange);
    };
  }, []);

  const togglePlayerFullscreen = async () => {
    const container = playerContainerRef.current;
    const iframe = iframeRef.current;
    if (!container) return;

    // Exit fullscreen
    const exitFs =
      document.exitFullscreen?.bind(document) ||
      (document as any).webkitExitFullscreen?.bind(document) ||
      (document as any).mozCancelFullScreen?.bind(document) ||
      (document as any).msExitFullscreen?.bind(document);

    const fullscreenEl =
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).mozFullScreenElement;

    if (fullscreenEl) {
      exitFs?.();
      return;
    }

    // Request fullscreen — try container first, then iframe (iOS Safari)
    const requestFs =
      container.requestFullscreen?.bind(container) ||
      (container as any).webkitRequestFullscreen?.bind(container) ||
      (container as any).mozRequestFullScreen?.bind(container) ||
      (container as any).msRequestFullscreen?.bind(container);

    if (requestFs) {
      try { await requestFs(); return; } catch { /* fall through to iframe */ }
    }

    // iOS Safari: fullscreen must be requested on the iframe/video element
    if (iframe) {
      const iframeFs =
        (iframe as any).webkitRequestFullscreen?.bind(iframe) ||
        (iframe as any).mozRequestFullScreen?.bind(iframe);
      try { iframeFs?.(); } catch { /* unsupported */ }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeResourceViewer();
    };
    if (viewingResource) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [viewingResource, closeResourceViewer]);

  const getFileExtension = (filePath: string): string =>
    (filePath.split('.').pop()?.toLowerCase() ?? '').toUpperCase();

  const isPreviewable = (filePath: string): boolean =>
    ['pdf', 'png', 'jpg', 'jpeg', 'gif', 'webp'].includes(filePath.split('.').pop()?.toLowerCase() ?? '');

  const totalLessons = lessons.reduce((acc, l) => acc + 1 + l.sub_lessons.length, 0);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center">
          <svg className="animate-spin w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
      </ProtectedRoute>
    );
  }

  if (error) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link
              href="/dashboard"
              className="inline-block px-6 py-3 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <style>{`
        @keyframes watermark-drift {
          0%   { top: 8%;  left: 5%;  }
          25%  { top: 75%; left: 60%; }
          50%  { top: 15%; left: 80%; }
          75%  { top: 65%; left: 10%; }
          100% { top: 8%;  left: 5%;  }
        }
      `}</style>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link
                  href="/dashboard"
                  className="text-gray-600 hover:text-emerald-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </Link>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">{course?.title}</h1>
                  <p className="text-sm text-gray-500">
                    {lessons.length} topic{lessons.length !== 1 ? 's' : ''} · {totalLessons} total lesson{totalLessons !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row">
          {/* Sidebar */}
          <aside className="order-2 lg:order-1 w-full lg:w-80 bg-white border-r border-gray-200 lg:min-h-[calc(100vh-73px)] overflow-y-auto">
            <div className="p-4">
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Course Content
              </h2>

              {lessons.length === 0 ? (
                <p className="text-gray-500 text-sm">No lessons available yet.</p>
              ) : (
                <div className="space-y-1.5">
                  {lessons.map((topic, topicIndex) => {
                    const hasSubLessons = topic.sub_lessons.length > 0;
                    const isExpanded = expandedTopics.has(topic.id);
                    const isTopicSelected = selectedLesson?.id === topic.id;

                    return (
                      <div key={topic.id}>
                        {/* Topic header */}
                        <button
                          onClick={() => {
                            if (hasSubLessons) {
                              toggleTopic(topic.id);
                            } else {
                              selectLesson(topic);
                            }
                          }}
                          className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center gap-2.5 ${
                            isTopicSelected
                              ? 'bg-emerald-50 border-2 border-emerald-500'
                              : 'border-2 border-transparent hover:bg-gray-50'
                          }`}
                        >
                          {/* Topic number badge */}
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                            isTopicSelected ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {topicIndex + 1}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className={`font-semibold text-sm leading-tight truncate ${
                              isTopicSelected ? 'text-emerald-700' : 'text-gray-900'
                            }`}>
                              {topic.title}
                            </p>
                            {hasSubLessons && (
                              <p className="text-xs text-gray-400 mt-0.5">
                                {topic.sub_lessons.length} lesson{topic.sub_lessons.length !== 1 ? 's' : ''}
                              </p>
                            )}
                            {!hasSubLessons && (topic.videos.length > 0 || topic.resources.length > 0) && (
                              <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-400">
                                {topic.videos.length > 0 && (
                                  <span>{topic.videos.length} video{topic.videos.length !== 1 ? 's' : ''}</span>
                                )}
                                {topic.resources.length > 0 && (
                                  <span>{topic.resources.length} resource{topic.resources.length !== 1 ? 's' : ''}</span>
                                )}
                              </div>
                            )}
                          </div>

                          {hasSubLessons && (
                            <svg
                              className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          )}
                        </button>

                        {/* Sub-lessons */}
                        {hasSubLessons && isExpanded && (
                          <div className="ml-5 mt-1 pl-3 border-l-2 border-gray-100 space-y-0.5">
                            {topic.sub_lessons.map((sub, subIndex) => {
                              const isSubSelected = selectedLesson?.id === sub.id;
                              return (
                                <button
                                  key={sub.id}
                                  onClick={() => selectLesson(sub)}
                                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                                    isSubSelected
                                      ? 'bg-emerald-50 border border-emerald-300'
                                      : 'border border-transparent hover:bg-gray-50'
                                  }`}
                                >
                                  <div className="flex items-start gap-2">
                                    <span className={`text-xs font-mono flex-shrink-0 mt-0.5 ${
                                      isSubSelected ? 'text-emerald-500' : 'text-gray-400'
                                    }`}>
                                      {topicIndex + 1}.{subIndex + 1}
                                    </span>
                                    <div className="min-w-0">
                                      <p className={`font-medium text-xs leading-snug ${
                                        isSubSelected ? 'text-emerald-700' : 'text-gray-800'
                                      }`}>
                                        {sub.title}
                                      </p>
                                      <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-400">
                                        {sub.videos.length > 0 && (
                                          <span className="flex items-center gap-0.5">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {sub.videos.length}
                                          </span>
                                        )}
                                        {sub.resources.length > 0 && (
                                          <span className="flex items-center gap-0.5">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            {sub.resources.length}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <main className="order-1 lg:order-2 flex-1 p-4 sm:p-6">
            {selectedLesson ? (
              <div className="max-w-4xl mx-auto space-y-6">

                {/* ── Video Player ── */}
                {selectedLesson.videos.length > 0 && (
                  <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Video tabs (shown when there are multiple videos) */}
                    {selectedLesson.videos.length > 1 && (
                      <div className="flex overflow-x-auto border-b border-gray-100 px-4 gap-1 pt-3">
                        {selectedLesson.videos.map((video, index) => (
                          <button
                            key={video.id}
                            onClick={() => setSelectedVideoIndex(index)}
                            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-t-lg text-sm font-medium transition-all border-b-2 -mb-px ${
                              selectedVideoIndex === index
                                ? 'border-emerald-500 text-emerald-700 bg-emerald-50'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {video.title || `Part ${index + 1}`}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Player */}
                    <div ref={playerContainerRef} className="aspect-video bg-black relative">
                      <iframe
                        ref={iframeRef}
                        src={getBunnyEmbedUrl(selectedLesson.videos[selectedVideoIndex].video_id)}
                        className="w-full h-full"
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      />
                      <button
                        type="button"
                        onClick={togglePlayerFullscreen}
                        className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-md bg-black/55 hover:bg-black/70 text-white text-xs font-medium backdrop-blur-sm transition-colors"
                        title={isPlayerFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                      >
                        {isPlayerFullscreen ? 'Exit Fullscreen' : 'Go Fullscreen'}
                      </button>
                      {/* Floating watermark */}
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
                        {watermarkLines.map((line, i) => <span key={i}>{line}</span>)}
                      </div>
                    </div>

                    {/* Video title (single-video case) */}
                    {selectedLesson.videos.length === 1 && (
                      <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {selectedLesson.videos[0].title || selectedLesson.title}
                      </div>
                    )}
                  </section>
                )}

                {/* ── Lesson Details ── */}
                <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                  {selectedLesson.parent_id && (
                    <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider mb-1">
                      {lessons.find((t) => t.id === selectedLesson.parent_id)?.title}
                    </p>
                  )}
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedLesson.title}</h2>
                  {selectedLesson.description && (
                    <p className="text-gray-600 leading-relaxed">{selectedLesson.description}</p>
                  )}
                </section>

                {/* ── Resources ── */}
                {selectedLesson.resources.length > 0 && (
                  <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Resources
                      <span className="ml-1 text-xs font-normal text-gray-400">
                        ({selectedLesson.resources.length})
                      </span>
                    </h3>

                    <div className="space-y-2">
                      {selectedLesson.resources.map((resource) => {
                        const ext = getFileExtension(resource.file_path);
                        const canPreview = isPreviewable(resource.file_path);
                        return (
                          <div
                            key={resource.id}
                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50 transition-colors group"
                          >
                            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-200 transition-colors">
                              <span className="text-[10px] font-bold text-emerald-700 leading-none">{ext || 'FILE'}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-900 text-sm truncate group-hover:text-emerald-800">
                                {resource.title || 'Resource'}
                              </p>
                              <p className="text-xs text-gray-400 mt-0.5">{ext} file</p>
                            </div>
                            <div className="flex items-center gap-1 flex-shrink-0">
                              {canPreview && (
                                <button
                                  onClick={() => setViewingResource(resource)}
                                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-100 rounded-lg hover:bg-emerald-200 transition-colors"
                                  title="View inline"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                  </svg>
                                  View
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* ── Empty State ── */}
                {selectedLesson.videos.length === 0 && selectedLesson.resources.length === 0 && (
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Content Coming Soon</h3>
                    <p className="text-gray-500">This lesson&apos;s content is being prepared. Check back later!</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Lessons Yet</h3>
                  <p className="text-gray-500">This course doesn&apos;t have any lessons yet.</p>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ── Resource / PDF Viewer Modal ── */}
      {viewingResource && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex flex-col"
          onContextMenu={(e) => e.preventDefault()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-gray-900 flex-shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="px-2 py-0.5 bg-emerald-700 text-emerald-100 text-xs font-bold rounded">
                {getFileExtension(viewingResource.file_path)}
              </span>
              <h3 className="text-white font-medium truncate">
                {viewingResource.title || 'Resource'}
              </h3>
            </div>
            <button
              onClick={closeResourceViewer}
              className="text-gray-400 hover:text-white transition-colors p-1 flex-shrink-0 ml-4"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Embed */}
          <div className="flex-1 relative select-none">
            <iframe
              src={`${getStaticUrl(viewingResource.file_path)}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
              className="w-full h-full"
              style={{ pointerEvents: 'auto' }}
              title={viewingResource.title || 'Resource'}
            />
            {/* Watermark */}
            <div
              className="absolute pointer-events-none"
              style={{
                zIndex: 10,
                color: 'rgba(0, 0, 0, 0.12)',
                fontSize: '13px',
                fontWeight: 600,
                userSelect: 'none',
                letterSpacing: '0.5px',
                animation: 'watermark-drift 30s ease-in-out infinite',
                display: 'flex',
                flexDirection: 'column',
                lineHeight: '1.6',
              }}
            >
              {watermarkLines.map((line, i) => <span key={i}>{line}</span>)}
            </div>
            {/* Block corner download button in some browsers */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-transparent" />
          </div>
        </div>
      )}
    </ProtectedRoute>
  );
}
