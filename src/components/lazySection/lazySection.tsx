"use client";

import { useInView } from "react-intersection-observer";
import { useState } from "react";
import TrendingSkeleton from "../media-secion/TrendingSkeleton";

export default function LazySection({
  children,
}: {
  children: React.ReactNode;
}) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [show, setShow] = useState(false);

  if (inView && !show) {
    setShow(true);
  }

  return (
    <div ref={ref}>
      {show ? children : <TrendingSkeleton />}
    </div>
  );
}