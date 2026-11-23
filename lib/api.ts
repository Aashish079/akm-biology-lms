const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

interface ApiOptions extends RequestInit {
  skipAuth?: boolean;
}

// Get device ID for login
export const getDeviceId = (): string => {
  if (typeof window === 'undefined') return '';
  let deviceId = localStorage.getItem('device_id');
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem('device_id', deviceId);
  }
  return deviceId;
};

export async function apiClient<T = unknown>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const { skipAuth = false, ...fetchOptions } = options;
  const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;

  const response = await fetch(`${API_URL}/api/v1${endpoint}`, {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      ...(!skipAuth && token && { Authorization: `Bearer ${token}` }),
      ...(!skipAuth && { 'X-Device-ID': getDeviceId() }),
      ...fetchOptions.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
    throw new Error(error.detail || `API Error: ${response.status}`);
  }

  return response.json();
}

// Types
export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface UserInfo {
  id: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  is_verified: boolean;
  phone?: string | null;
}

export interface StudentProfile {
  first_name: string;
  last_name: string;
  phone: string;
  location: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  message?: string;
  user?: UserInfo;
}

export interface Course {
  id: string;
  title: string;
  description: string | null;
  price: number;
  is_active: boolean;
  created_at: string;
}

export interface CoursesResponse {
  message: string;
  data: Course[];
}

export interface LessonVideo {
  id: string;
  title: string | null;
  created_at: string;
  // No video_id: the Bunny GUID is a permanent public identifier and the API no
  // longer sends it to students. Use getPlaybackUrl(video.id) to play.
}

export interface LessonResource {
  id: string;
  title: string | null;
  file_path: string;
  created_at: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  parent_id: string | null;
  title: string;
  description: string | null;
  sort_order: number;
  videos: LessonVideo[];
  resources: LessonResource[];
  sub_lessons: Lesson[];
  created_at: string;
}

export interface LessonsResponse {
  message: string;
  data: {
    lessons: Lesson[];
    pagination: Pagination;
  };
}

export interface LessonResponse {
  message: string;
  data: Lesson;
}

export interface EnrollmentUser {
  id: string;
  email: string;
  full_name: string;
}

export interface EnrollmentCourse {
  id: string;
  title: string;
  price: number;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  status: 'pending' | 'approved' | 'rejected';
  payment_proof_file: string | null;
  remarks: string | null;
  created_at: string;
  user: EnrollmentUser | null;
  course: EnrollmentCourse | null;
}

export interface EnrollmentListResponse {
  message: string;
  data: {
    enrollments: Enrollment[];
    pagination: Pagination;
  };
}

export interface EnrollmentResponse {
  message: string;
  data: Enrollment;
}

// Auth API
export const login = async (email: string, password: string): Promise<{ access_token: string; user: UserInfo }> => {

  const response = await fetch(`${API_URL}/api/v1/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Device-Id': getDeviceId(),
      'User-Agent': typeof navigator !== 'undefined' ? navigator.userAgent : 'node',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Invalid credentials' }));
    throw new Error(error.detail || 'Login failed');
  }

  const result: {data: LoginResponse} = await response.json();

  if (!result.data||!result.data.user) {
    throw new Error('User info not found in response');
  }

  return {
    access_token: result.data.access_token,
    user: result.data.user,
  };
};

export const clearSessionAndLogin = async (
  email: string,
  password: string
): Promise<{ access_token: string; user: UserInfo }> => {
  const response = await fetch(`${API_URL}/api/v1/auth/clear-session`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Device-Id': getDeviceId(),
      'User-Agent': typeof navigator !== 'undefined' ? navigator.userAgent : 'node',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Failed to clear session' }));
    throw new Error(error.detail || 'Failed to clear session');
  }

  const result: { data: LoginResponse } = await response.json();

  if (!result.data || !result.data.user) {
    throw new Error('User info not found in response');
  }

  return { access_token: result.data.access_token, user: result.data.user };
};

export const register = async (
  email: string,
  password: string,
  firstName: string,
  lastName: string,
  phone: string,
  location: string
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/api/v1/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      password,
      first_name: firstName,
      last_name: lastName,
      phone,
      location,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Registration failed' }));
    throw new Error(error.detail || 'Registration failed');
  }

  return response.json();
};

export const verifyOtp = async (email: string, otp: string): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/api/v1/auth/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, otp }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Verification failed' }));
    throw new Error(error.detail || 'Verification failed');
  }

  return response.json();
};

export const logout = async (): Promise<void> => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
  const deviceId = getDeviceId();

  // Clear local storage first to prevent issues if API call fails
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }

  // Try to logout from server to free device slot
  if (token && deviceId) {
    try {
      await fetch(`${API_URL}/api/v1/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'X-Device-ID': deviceId,
        },
        body: JSON.stringify({}), // Empty body required by LogoutRequest schema
      });
    } catch {
      // Ignore logout API errors - user is already logged out locally
    }
  }
};

export const changePassword = async (oldPassword: string, newPassword: string): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/api/v1/auth/change-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${typeof window !== 'undefined' ? localStorage.getItem('access_token') : ''}`,
      // Bypasses apiClient, so the device header has to be set explicitly.
      'X-Device-ID': getDeviceId(),
    },
    body: JSON.stringify({
      old_password: oldPassword,
      new_password: newPassword,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Password change failed' }));
    throw new Error(error.detail || 'Password change failed');
  }

  return response.json();
};

export const forgotPassword = async (email: string): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/api/v1/auth/forgot-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Failed to send reset OTP' }));
    throw new Error(error.detail || 'Failed to send reset OTP');
  }

  return response.json();
};

export const resetPassword = async (email: string, otp: string, newPassword: string): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/api/v1/auth/reset-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      otp,
      new_password: newPassword,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Password reset failed' }));
    throw new Error(error.detail || 'Password reset failed');
  }

  return response.json();
};

export const getCurrentUser = (): Promise<{ message: string; data: UserInfo }> =>
  apiClient('/auth/me');

// Courses API
export const getCourses = (skip: number = 0, limit: number = 100): Promise<CoursesResponse> =>
  apiClient(`/courses/?skip=${skip}&limit=${limit}`);

// Lessons API
export const getLessons = (courseId: string, page: number = 1, limit: number = 100): Promise<LessonsResponse> =>
  apiClient(`/lessons/course/${courseId}?page=${page}&limit=${limit}`);

export const getLesson = (lessonId: string): Promise<LessonResponse> =>
  apiClient(`/lessons/${lessonId}`);

// Enrollments API
export const getMyEnrollments = (page: number = 1, pageSize: number = 10): Promise<EnrollmentListResponse> =>
  apiClient(`/enrollments?page=${page}&page_size=${pageSize}`);

export const createEnrollment = async (courseId: string, paymentProof: File): Promise<EnrollmentResponse> => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;

  const formData = new FormData();
  formData.append('course_id', courseId);
  formData.append('file', paymentProof);

  const response = await fetch(`${API_URL}/api/v1/enrollments`, {
    method: 'POST',
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      // Bypasses apiClient (multipart body), so set the device header explicitly.
      // Content-Type is deliberately omitted so fetch sets the FormData boundary.
      'X-Device-ID': getDeviceId(),
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Enrollment failed' }));
    throw new Error(error.detail || 'Enrollment failed');
  }

  return response.json();
};

export interface PlaybackUrl {
  url: string;
  expires_at: number;   // unix seconds
  ttl_seconds: number;
}

/**
 * Fetch a short-lived signed Bunny embed URL for one video.
 *
 * Replaces the old getBunnyEmbedUrl, which built an unsigned, never-expiring URL
 * on the client from a publicly-inlined library ID — anyone who read it out of
 * the DOM could play or download the video forever, from anywhere.
 *
 * Signing happens server-side, so the library ID no longer ships to the browser.
 * Call this at play time only, and never cache or persist the result: for its
 * lifetime the URL is a bearer credential.
 *
 * `lessonVideoId` is LessonVideo.id (our UUID), not the Bunny GUID.
 */
export const getPlaybackUrl = async (lessonVideoId: string): Promise<PlaybackUrl> => {
  const res = await apiClient<{ message: string; data: PlaybackUrl }>(
    `/lessons/videos/${lessonVideoId}/playback`,
    { method: 'POST' }
  );
  return res.data;
};

// Static file URL helper
export const getStaticUrl = (path: string): string => {
  // If it's already a full URL (CloudFront/S3), return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  // Local static files
  if (path.startsWith('/static/')) {
    return `${API_URL}/api/v1${path}`;
  }
  return `${API_URL}/api/v1/static/${path}`;
};

// Tests
export interface TestOption {
  id: string;
  option_text: string;
  sort_order: number;
}

export interface TestQuestion {
  id: string;
  question_text: string;
  marks: number;
  is_multiple_choice: boolean;
  difficulty_level: string | null;
  options: TestOption[];
  sort_order: number;
}

export interface MCQTest {
  id: string;
  name: string;
  description: string | null;
  full_marks: number;
  pass_marks: number;
  no_of_questions: number;
  time_minutes: number;
  is_active: boolean;
  is_published: boolean;
  current_questions_count: number;
  created_at: string;
}

export interface MCQTestDetail extends MCQTest {
  questions: TestQuestion[];
}

export interface TestAttemptAnswer {
  question_id: string;
  is_correct: boolean;
  marks_awarded: number;
  selected_option_ids: string;
  correct_option_ids: string;
}

export interface ReviewOption {
  id: string;
  option_text: string;
  is_correct: boolean;
  was_selected: boolean;
  sort_order: number;
}

export interface ReviewQuestion {
  question_id: string;
  question_text: string;
  hint: string | null;
  is_correct: boolean;
  marks: number;
  marks_awarded: number;
  options: ReviewOption[];
}

export interface TestAttemptReview {
  attempt_id: string;
  test_id: string;
  test_name: string;
  marks_obtained: number;
  percentage: number;
  is_passed: boolean;
  correct_answers: number;
  wrong_answers: number;
  questions_attempted: number;
  total_questions: number;
  time_taken_seconds: number | null;
  questions: ReviewQuestion[];
}

export interface TestAttemptReviewResponse {
  message: string;
  data: TestAttemptReview;
}

export interface TestAttemptResult {
  id: string;
  test_id: string;
  test_name: string;
  marks_obtained: number;
  percentage: number;
  is_passed: boolean;
  correct_answers: number;
  wrong_answers: number;
  questions_attempted: number;
  total_questions: number;
  time_taken_seconds: number;
  answers: TestAttemptAnswer[];
}

export interface TestsListResponse {
  message: string;
  data: { tests: MCQTest[]; pagination: Pagination };
}

export interface TestDetailResponse {
  message: string;
  data: MCQTestDetail;
}

export interface TestSubmitResponse {
  message: string;
  data: TestAttemptResult;
}

export const getAvailableTests = (): Promise<TestsListResponse> =>
  apiClient('/tests?page=1&page_size=100');

export const getTestForStudent = (id: string): Promise<TestDetailResponse> =>
  apiClient(`/tests/${id}`);

export const submitTest = (
  testId: string,
  answers: { question_id: string; selected_option_ids: string[] }[]
): Promise<TestSubmitResponse> =>
  apiClient(`/tests/${testId}/submit`, {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });

export const getTestAttemptReview = (
  testId: string,
  attemptId: string
): Promise<TestAttemptReviewResponse> =>
  apiClient(`/tests/${testId}/attempts/${attemptId}/review`);

export interface LeaderboardEntry {
  rank: number;
  user_id: string;
  user_name: string;
  marks_obtained: number;
  percentage: number;
  time_taken_seconds: number | null;
  submitted_at: string | null;
  is_passed: boolean;
}

export interface Leaderboard {
  test_id: string;
  test_name: string;
  full_marks: number;
  pass_marks: number;
  total_participants: number;
  entries: LeaderboardEntry[];
}

export interface LeaderboardResponse {
  message: string;
  data: Leaderboard;
}

export const getTestLeaderboard = (testId: string, limit = 100): Promise<LeaderboardResponse> =>
  apiClient(`/tests/${testId}/leaderboard?limit=${limit}`);
