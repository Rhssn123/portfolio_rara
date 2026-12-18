import type { ComponentType } from "react";
import { SiBootstrap, SiJavascript, SiLaravel, SiMysql, SiPhp } from "react-icons/si";
import { DiCss3 } from "react-icons/di";
import { FaCode } from "react-icons/fa6";

type IconProps = { size?: number; color?: string };
type Logo = { Icon: ComponentType<IconProps>; color: string };

// Library ikon tidak punya logo Tableau, jadi digambar sederhana:
// pola tanda plus dari batang-batang kecil. Boleh diganti logo resmi
// (file SVG di folder public) kalau mau.
function TableauMark({ size = 26, color = "#E97627" }: IconProps) {
  const bars: [number, number, number, number][] = [
    [11, 2, 2, 7], [11, 15, 2, 7], [2, 11, 7, 2], [15, 11, 7, 2],
    [5, 5, 1.6, 4], [17.4, 5, 1.6, 4], [5, 15, 1.6, 4], [17.4, 15, 1.6, 4],
    [8, 3, 1.6, 3], [14.4, 3, 1.6, 3], [8, 18, 1.6, 3], [14.4, 18, 1.6, 3],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      {bars.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={0.6} fill={i < 4 ? "#1F3A6E" : color} />
      ))}
    </svg>
  );
}

// Nama harus sama dengan `name` di hardSkills (lib/data.ts).
const LOGOS: Record<string, Logo[]> = {
  Laravel: [{ Icon: SiLaravel, color: "#FF2D20" }],
  PHP: [{ Icon: SiPhp, color: "#777BB4" }],
  MySQL: [{ Icon: SiMysql, color: "#4479A1" }],
  JavaScript: [{ Icon: SiJavascript, color: "#E5B800" }],
  "CSS & Bootstrap": [
    { Icon: DiCss3, color: "#1572B6" },
    { Icon: SiBootstrap, color: "#7952B3" },
  ],
  Tableau: [{ Icon: TableauMark, color: "#E97627" }],
};

export default function SkillIcons({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-20 w-20 rounded-3xl" : "h-12 w-12 rounded-2xl";
  const px = size === "lg" ? 44 : 26;
  const logos = LOGOS[name] ?? [{ Icon: FaCode, color: "#3b82f6" }];

  return (
    <div className="flex items-center gap-2">
      {logos.map(({ Icon, color }, i) => (
        <span
          key={i}
          className={`flex ${box} items-center justify-center`}
          style={{ backgroundColor: `${color}1f` }}
        >
          <Icon size={px} color={color} />
        </span>
      ))}
    </div>
  );
}
