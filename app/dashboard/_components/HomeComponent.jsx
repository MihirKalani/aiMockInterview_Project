'use client';
import React, { Suspense } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

function HomeComponent() {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push('/dashboard');
  };

  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-teal-500 p-4">
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-lg shadow-lg max-w-md w-full text-center animate-fade-in">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
            Welcome to the Mock Interview Platform
          </h1>
          <p className="text-gray-600 mb-6">
            Ready to sharpen your skills? Create a mock interview now to practice and improve your performance!
          </p>
          <button
            onClick={handleButtonClick}
            className="inline-block px-6 py-3 text-lg font-semibold text-white bg-teal-600 rounded-lg shadow-md hover:bg-teal-700 transition duration-300 transform hover:scale-105"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </Suspense>
  );
}

export default dynamic(() => Promise.resolve(HomeComponent), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center min-h-screen">Loading...</div>
});
