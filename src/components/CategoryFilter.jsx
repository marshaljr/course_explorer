export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = category === selected;
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            aria-pressed={isActive}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              isActive
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:ring-indigo-300 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
