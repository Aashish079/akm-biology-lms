"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function PaymentsPage() {
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [hasSentToWhatsApp, setHasSentToWhatsApp] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveScreenshot = () => {
    setScreenshot(null);
    setScreenshotPreview(null);
    setHasSentToWhatsApp(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSendToWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello! I have completed my payment for AKM Biology Live Classes. Please find my payment screenshot attached. Kindly verify and confirm my enrollment. Thank you!`
    );
    window.open(`https://wa.me/9779702453639?text=${message}`, "_blank");
    setHasSentToWhatsApp(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Complete Your <span className="text-emerald-600">Payment</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Follow the steps below to enroll in our live biology classes
          </p>
        </div>

        {/* Step 1 - Payment */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm">
              1
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Make Payment via QR Code
            </h2>
          </div>

          <p className="text-gray-600 mb-8 pl-11">
            Scan one of the QR codes below to complete your payment. You can pay
            using <strong>eSewa</strong> or <strong>Bank Transfer</strong>.
          </p>

          {/* QR Codes Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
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

          {/* Important Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <svg
                className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              <div>
                <h4 className="font-semibold text-amber-800">Important</h4>
                <p className="text-amber-700 text-sm">
                  Please complete your payment first before proceeding to
                  registration. Your enrollment will be confirmed only after
                  payment verification.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 - Upload Screenshot */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm">
              2
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Upload Payment Screenshot & Send via WhatsApp
            </h2>
          </div>

          <p className="text-gray-600 mb-6 pl-11">
            Take a screenshot of your payment receipt and upload it below. Then
            send it to us via WhatsApp for verification.
          </p>

          <div className="pl-11">
            {/* File Upload Area */}
            {!screenshotPreview ? (
              <div
                className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-emerald-400 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                <svg
                  className="w-12 h-12 text-gray-400 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-gray-600 font-medium mb-1">
                  Click to upload your payment screenshot
                </p>
                <p className="text-sm text-gray-400">
                  PNG, JPG, JPEG up to 10MB
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Preview */}
                <div className="relative w-full max-w-sm mx-auto">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                    <Image
                      src={screenshotPreview}
                      alt="Payment Screenshot Preview"
                      fill
                      className="object-contain bg-gray-50"
                    />
                  </div>
                  <button
                    onClick={handleRemoveScreenshot}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors shadow-md"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                <p className="text-sm text-gray-500 text-center">
                  {screenshot?.name}
                </p>
              </div>
            )}

            {/* WhatsApp Button */}
            {screenshotPreview && (
              <div className="mt-6">
                {!hasSentToWhatsApp ? (
                  <button
                    onClick={handleSendToWhatsApp}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-green-700 transition-colors w-full sm:w-auto"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Send Screenshot via WhatsApp
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-green-600 font-medium">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    WhatsApp opened! Please attach the screenshot and send it.
                  </div>
                )}

                <p className="text-sm text-gray-500 mt-3">
                  <strong>Note:</strong> WhatsApp will open with a pre-filled
                  message. Please attach your screenshot AGAIN manually before
                  sending.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Step 3 - Register */}
        <div className={`bg-white rounded-2xl shadow-lg p-6 sm:p-8 ${!hasSentToWhatsApp ? "opacity-60" : ""}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${hasSentToWhatsApp ? "bg-emerald-600" : "bg-gray-400"} text-white font-bold text-sm`}>
              3
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Register for Live Classes
            </h2>
          </div>

          <p className="text-gray-600 mb-6 pl-11">
            After sending your payment screenshot via WhatsApp, click the button
            below to register for the live classes on Zoom.
          </p>

          <div className="pl-11">
            {hasSentToWhatsApp ? (
              <Link
                href="https://us06web.zoom.us/meeting/register/Fngg9PIwR8yzbNKe7OMpEQ#/registration"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                Register on Zoom
              </Link>
            ) : (
              <button
                disabled
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gray-300 px-8 py-3 text-base font-semibold text-gray-500 cursor-not-allowed"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                Register on Zoom
              </button>
            )}

            {!hasSentToWhatsApp && (
              <p className="text-sm text-gray-500 mt-3">
                Complete Step 2 to enable this button.
              </p>
            )}
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link
            href="/"
            className="text-emerald-600 hover:text-emerald-700 font-medium inline-flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
