import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-gray-500 px-4">
      <h1 className="text-9xl font-extrabold mb-4 text-red-500">404</h1>
      <h2 className="text-3xl md:text-4xl font-semibold mb-6">Page Not Found</h2>
      <p className="text-gray-500 mb-8 text-center max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-200"
      >
        Go to Homepage
      </Link>
    </div>
  );
}

export default NotFoundPage;
