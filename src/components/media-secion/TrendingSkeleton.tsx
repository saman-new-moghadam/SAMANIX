"use client";

const TrendingSkeleton = () => {
  return (
    <div className="mt-6 skeleton-trending-component overflow-hidden">
      <div className="container-custom">
        <div className="mb-6 flex items-center gap-8">
          <div className="h-8 w-36 animate-pulse  rounded bg-neutral-700" />

          <div className="h-10 w-52 animate-pulse  rounded-full bg-neutral-700" />
        </div>

        <div className="flex gap-3 max-w-[1280px] overflow-hidden">
          {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="w-[148px] h-[300px] shrink-0 ">
              <div className="w-[148px] h-[222px] animate-pulse  rounded-lg bg-neutral-700" />

              <div className="mt-3 h-5 w-4/5 animate-pulse  rounded bg-neutral-700" />

              <div className="mt-2 h-4 w-2/5 animate-pulse  rounded bg-neutral-700" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingSkeleton;
