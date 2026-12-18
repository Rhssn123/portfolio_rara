"use client";

import dynamic from "next/dynamic";

const SkillsScene = dynamic(() => import("./SkillsScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

export default function SkillsSceneLoader() {
  return <SkillsScene />;
}