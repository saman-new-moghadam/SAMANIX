"use client";

import { useRouter } from "next/navigation";

export default function RefreshButton() {
  const router = useRouter();

  return (
    <button className="border border-black p-2 mt-2 cursor-pointer rounded-xl" onClick={() => router.refresh()}>
      Refresh
    </button>
  );
}