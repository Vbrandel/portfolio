import type { ReactNode } from "react";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiFigma,
  SiNodedotjs,
  SiGit,
  SiReactrouter,
  SiWordpress,
  SiElementor,
} from "react-icons/si";
import { FaLayerGroup } from "react-icons/fa";

export interface SkillItem {
  name: string;
  category: string;
  color?: string;
}

interface SkillsCardProps {
  skills: SkillItem[];
}

const iconMap: Record<string, ReactNode> = {
  React: <SiReact className="h-3.5 w-3.5 text-sky-500" />,
  TypeScript: <SiTypescript className="h-3.5 w-3.5 text-blue-600" />,
  JavaScript: <SiJavascript className="h-3.5 w-3.5 text-amber-500" />,
  Tailwind: <SiTailwindcss className="h-3.5 w-3.5 text-cyan-500" />,
  HTML: <SiHtml5 className="h-3.5 w-3.5 text-orange-500" />,
  CSS: <SiCss className="h-3.5 w-3.5 text-indigo-500" />,
  "UX/UI": <SiFigma className="h-3.5 w-3.5 text-purple-500" />,
  "Node.js": <SiNodedotjs className="h-3.5 w-3.5 text-emerald-600" />,
  Git: <SiGit className="h-3.5 w-3.5 text-rose-500" />,
  "React Router": <SiReactrouter className="h-3.5 w-3.5 text-pink-500" />,
  Wordpress: <SiWordpress className="h-3.5 w-3.5 text-slate-700" />,
  Elementor: <SiElementor className="h-3.5 w-3.5 text-fuchsia-600" />,
  Divi: <FaLayerGroup className="h-3.5 w-3.5 text-violet-600" />,
};

const CATEGORIES = ["Front-end & UI", "Écosystème & Outils", "CMS / No-code"];

export default function SkillsCard({ skills }: SkillsCardProps) {
  return (
    <div className="space-y-3.5">
      {CATEGORIES.map((category) => {
        const categorySkills = skills.filter(
          (skill) => skill.category === category
        );

        if (categorySkills.length === 0) return null;

        return (
          <div key={category}>
            <h3 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              {category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {categorySkills.map((skill) => (
                <span
                  key={skill.name}
                  className={`inline-flex items-center gap-1.5 rounded-lg border border-black/5 px-2.5 py-1 text-xs font-medium shadow-2xs transition-transform duration-150 hover:-translate-y-0.5 ${
                    skill.color ?? "bg-stone-100 text-stone-700"
                  }`}
                >
                  {iconMap[skill.name]}
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}