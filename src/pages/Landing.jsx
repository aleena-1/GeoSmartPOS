import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center text-center px-6">

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        AI Retail Geofencing Platform
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-xl mb-8">
        Deliver intelligent location-based offers to customers using
        geofencing, AI-powered recommendations, and retail analytics.
      </p>

      {/* Navigation Buttons */}
      <div className="flex gap-6">

        <Link
          to="/customer"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Customer Dashboard
        </Link>

        <Link
          to="/retail"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Retail Dashboard
        </Link>

        <Link
          to="/supply"
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
        >
          Supply Dashboard
        </Link>

      </div>

    </div>
  );
}