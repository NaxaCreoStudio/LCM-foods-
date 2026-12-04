
"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(
  () => import("@/components/hero-scene"),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full place-items-center text-[#e7bd75] text-xs tracking-[.3em]">
        PREPARING EXPERIENCE
      </div>
    ),
  }
);

export default HeroScene;
