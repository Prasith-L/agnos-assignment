'use client';

import Link from 'next/link';

export default function RegisterSuccess() {
    return (
        <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-8 md:p-12 text-center animate-in zoom-in-95 duration-500">
                {/* Success Icon */}
                <div className="mb-6 flex justify-center">
                    <div className="h-20 w-20 bg-green-50 rounded-full flex items-center justify-center border-4 border-white shadow-lg shadow-green-200/50">
                        <svg className="h-10 w-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </div>

                {/* Content */}
                <h1 className="text-3xl font-black text-gray-900 mb-2 tracking-tight uppercase">Registration Successful!</h1>
                <p className="text-gray-500 font-medium mb-8 leading-relaxed">
                    Thank you for your submission. Your data has been securely processed and recorded.
                </p>

                {/* Action Buttons */}
                <div className="space-y-3">
                    <Link
                        href="/register"
                        className="block w-full py-4 px-6 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 active:scale-[0.98] transition-all"
                    >
                        Register Another
                    </Link>
                    <Link
                        href="/"
                        className="block w-full py-4 px-6 rounded-2xl bg-white border-2 border-gray-100 text-gray-500 font-bold text-lg hover:border-gray-200 hover:bg-gray-50 transition-all"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
