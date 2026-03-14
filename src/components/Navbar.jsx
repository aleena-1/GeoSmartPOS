import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Project Title */}
        <Link to="/" className="text-xl font-bold">
          GeoSmartPOS
        </Link>

        {/* Navigation Links */}
        <div className="space-x-6">

          <Link
            to="/customer"
            className="hover:text-yellow-400 transition"
          >
            Customer
          </Link>

          <Link
            to="/retail"
            className="hover:text-yellow-400 transition"
          >
            Retail
          </Link>

          <Link
            to="/supply"
            className="hover:text-yellow-400 transition"
          >
            Supply
          </Link>

        </div>

      </div>
    </nav>
  );
}