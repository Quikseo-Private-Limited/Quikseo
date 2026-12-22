import { ShieldAlert } from "lucide-react";
import { Link } from "wouter";

export default function AdminNotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mb-6">
        <ShieldAlert className="w-10 h-10 text-red-600" />
      </div>

      <h1
        className="text-6xl font-bold mb-3"
        style={{ fontFamily: "Poppins, sans-serif", color: "#0F2C59" }}
      >
        404
      </h1>

      <h2 className="text-2xl font-semibold text-gray-800 mb-3">
        Admin Page Not Found
      </h2>   

      <p className="text-gray-500 max-w-md mb-8">
        The admin page you are trying to access doesn't exist or has been moved.
      </p>
   
      <Link href="/admin">
        <button
          className="px-6 py-3 rounded-lg text-white font-semibold"
          style={{ background: "#0F2C59" }}
        >
          Back to Dashboard
        </button>
      </Link>
    </div>
  );
}