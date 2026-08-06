import Link from "next/link";
import { Film } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
      <Film className="w-16 h-16 text-gray-400 mb-5" />

      <h1 className="text-6xl font-bold mb-4">
        404
      </h1>

      <h2 className="text-2xl font-semibold mb-3">
        Movie not found
      </h2>

      <p className="text-gray-500 max-w-md mb-8">
        The movie or page you are looking for does not exist or has been removed.
      </p>

      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-black text-white hover:opacity-80 transition"
      >
        Back to Home
      </Link>
    </div>
  );
}