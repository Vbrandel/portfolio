
import type { ReactNode } from "react";
import { FaUser } from "react-icons/fa";
import type { IconType } from "react-icons";

type CardProps = {
  title?: string;
  badge?: string;
  content?: string;
  className?: string;
  children?: ReactNode;
  iconClassName?: IconType;
};

export default function Cards({
  title,
  badge,
  content,
  className = "",
  children,
  iconClassName: Icon = FaUser,
}: CardProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white bg-card shadow-md shadow-black/20 ${className}`}
    >
      {title && (
        <div className="flex w-full items-center gap-3 bg-bgtitlecard px-6 py-4 border-b-1 border-slate-200">
          <Icon className="text-2xl text-title" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-title">{title}</h2>
        </div>
      )}

      <div className="p-6">
        {badge && (
          <div className="mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
              <span
                className="h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              {badge}
            </span>
          </div>
        )}

        {content && (
          <p className="leading-7 text-stone-800">{content}</p>
        )}

        {children}
      </div>
    </div>
  );
}
