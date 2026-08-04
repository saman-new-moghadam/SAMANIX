import { Info } from "lucide-react";
const WhatIsYourVibe = () => {
  return (
    <div
      style={{
        backgroundColor: "var(--vibrantDarkBlue)",
      }}
      className="hidden transition-transform duration-100 ease-in-out hover:scale-105 cursor-pointer p-2 rounded-3xl font-bold px-3 sm:flex items-center gap-2"
    >
      <span>
        What&lsquo;s your{" "}
        <span style={{ borderBottom: "3px solid var(--lightBlue)" }}>Vibe</span>
      </span>{" "}
      <Info size={15} className="shrink-0 translate-y-px cursor-auto" />
    </div>
  );
};

export default WhatIsYourVibe;
