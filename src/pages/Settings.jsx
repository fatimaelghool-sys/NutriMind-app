import { Link } from "react-router-dom";

export default function Settings() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50 p-6">
      <h1 className="text-4xl font-bold text-navy-700 mb-6">Settings</h1>
      <button className="bg-navy-700 text-white px-4 py-2 rounded w-64 hover:bg-navy-800 mb-4">
        Edit Profile
      </button>
      <button className="bg-red-600 text-white px-4 py-2 rounded w-64 hover:bg-red-700 mb-4">
        Logout
      </button>
      <Link to="/dashboard" className="text-navy-700 hover:underline">
        Back to Dashboard
      </Link>
    </div>
  );
}
