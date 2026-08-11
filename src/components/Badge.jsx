import { Flame, Sparkles } from "lucide-react";

const VARIANTS = {
  category: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  bestseller:
    "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  discount: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-400",
};

const ICONS = {
  bestseller: Flame,
  discount: Sparkles,
};

/**
 * Reusable pill badge. Pass `variant` to control color + optional icon,
 * and children for the label. Used for category tags, the bestseller
 * ribbon, and the discount tag on every CourseCard.
 */
export default function Badge({ variant = "category", children }) {
  const Icon = ICONS[variant];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${VARIANTS[variant]}`}>
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {children}
    </span>
  );
}
