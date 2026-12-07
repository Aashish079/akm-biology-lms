'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { getCourses, createEnrollment, Course } from '@/lib/api';

function EnrollPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseId = searchParams.get('id') ?? '';

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const res = await getCourses();
      const found = res.data.find((c) => c.id === courseId);
      if (found) {
        setCourse(found);
      } else {
        setError('Course not found');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load course');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPaymentProof(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentProof) {
      setError('Please upload payment proof');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await createEnrollment(courseId, paymentProof);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit enrollment');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Enrollment Submitted!</h2>
            <p className="text-gray-600 mb-6">
              Your enrollment request has been submitted successfully.
              We will review your payment and notify you once approved.
            </p>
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
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold text-gray-900">
                AKM <span className="text-emerald-600">Biology</span>
              </Link>
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
              </Link>
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <svg className="animate-spin w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : error && !course ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl">
              {error}
            </div>
          ) : course ? (
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* Course Header */}
              <div className="h-48 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <div className="text-center text-white">
                  <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
                  <p className="text-emerald-100 text-lg">
                    {course.price > 0 ? `Rs. ${course.price}` : 'Free'}
                  </p>
                </div>
              </div>

              <div className="p-8">
                {course.description && (
                  <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-2">About this course</h2>
                    <p className="text-gray-600">{course.description}</p>
                  </div>
                )}

                {/* Payment Instructions */}
                <div className="mb-8 p-6 bg-gray-50 rounded-2xl">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Instructions</h2>
                  <div className="space-y-4 text-gray-600">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium">
                        1
                      </div>
                      <p>Make payment of <strong>Rs. {course.price}</strong> via eSewa or Bank Transfer</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium">
                        2
                      </div>
                      <p>Take a screenshot of your payment confirmation</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium">
                        3
                      </div>
                      <p>Upload the screenshot below and submit your enrollment</p>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* eSewa QR */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-emerald-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                        Pay via eSewa
                      </h3>
                      <div className="relative aspect-square w-full max-w-[280px] mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
                        <Image
                          src="/EsewaQR.jpg"
                          alt="eSewa QR Code for Payment"
                          fill
                          className="object-contain p-2"
                          priority
                        />
                      </div>
                    </div>
                    {/* Bank Transfer QR */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                        Pay via Bank Transfer
                      </h3>
                      <div className="relative aspect-square w-full max-w-[280px] mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
                        <Image
                          src="/BankTransferQR.jpg"
                          alt="Bank Transfer QR Code for Payment"
                          fill
                          className="object-contain p-2"
                          priority
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Upload Form */}
                <form onSubmit={handleSubmit}>
                  {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                      {error}
                    </div>
                  )}

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Upload Payment Proof
                    </label>
                    <div className="relative border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-emerald-500 transition-colors">
                      {previewUrl ? (
                        <div className="space-y-4">
                          <div className="relative w-full max-w-sm mx-auto">
                            <Image
                              src={previewUrl}
                              alt="Payment proof preview"
                              width={400}
                              height={300}
                              className="rounded-xl object-contain"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentProof(null);
                              setPreviewUrl(null);
                            }}
                            className="text-sm text-red-600 hover:text-red-700"
                          >
                            Remove and upload different image
                          </button>
                        </div>
                      ) : (
                        <>
                          <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                          <p className="text-sm text-gray-400">PNG, JPG up to 10MB</p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || !paymentProof}
                    className="w-full py-4 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      'Submit Enrollment'
                    )}
                  </button>
                </form>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </ProtectedRoute>
  );
}

export default function EnrollPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50" />}>
      <EnrollPageContent />
    </Suspense>
  );
}
