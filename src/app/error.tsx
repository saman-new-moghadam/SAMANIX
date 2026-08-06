"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">

      <h1 className="text-4xl font-bold mb-4">
        Something went wrong
      </h1>

      <p className="text-gray-500 mb-8 max-w-md">
        We couldn t load the movie information right now.
        Please try again.
      </p>

      <button
        onClick={() => reset()}
        className="px-6 py-3 rounded-xl bg-black text-white hover:opacity-80 transition"
      >
        Try Again
      </button>

    </div>
  );
}