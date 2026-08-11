const LEVELS = { Beginner: 1, Intermediate: 2, Advanced: 3 };

/**
 * Three-dot meter showing how many of the three levels a course reaches.
 * A compact, glanceable alternative to a plain text badge.
 */
export default function DifficultyMeter({ level }) {
  const active = LEVELS[level] ?? 1;
  return (
    <div className="flex items-center gap-1.5" title={level}>
      <div className="flex gap-0.5">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={`h-1.5 w-1.5 rounded-full ${
              dot <= active
                ? "bg-indigo-500"
                : "bg-slate-200 dark:bg-slate-700"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-slate-500 dark:text-slate-400">
        {level}
      </span>
    </div>
  );
}
