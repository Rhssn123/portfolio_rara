"use client";

import dynamic from "next/dynamic";

// 3D hanya dimuat di browser, bukan saat render di server
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

export default function HeroSceneLoader() {
  return <HeroScene />;
}