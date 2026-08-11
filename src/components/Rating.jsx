import { Star } from "lucide-react";

/**
 * Renders a 5-star rating (with partial-fill precision) plus the numeric
 * score and formatted review count. Reused on every CourseCard.
 */
export default function Rating({ rating, reviews }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.min(Math.max(rating - i, 0), 1); // 0, partial, or 1
          return (
            <span key={i} className="relative inline-block h-3.5 w-3.5">
              <Star
                size={14}
                className="absolute inset-0 text-slate-300 dark:text-slate-600"
              />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star size={14} className="fill-amber-400 text-amber-400" />
              </span>
            </span>
          );
        })}
      </div>
      <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
        {rating.toFixed(1)}
      </span>
      <span className="text-xs text-slate-400 dark:text-slate-500">
        ({reviews.toLocaleString()})
      </span>
    </div>
  );
}
