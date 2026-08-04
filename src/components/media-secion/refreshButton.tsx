"use client";

export default function RefreshButton() {
  return (
    <button
      className="border border-black p-2 mt-2 cursor-pointer rounded-xl"
      onClick={() => window.location.reload()}
    >
      Refresh
    </button>
  );
}
