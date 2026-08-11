import { useMemo, useState } from "react";
import { GraduationCap, SearchX } from "lucide-react";
import { courses, categories } from "../data/courses.js";
import SearchBar from "../components/SearchBar.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import CourseCard from "../components/CourseCard.jsx";

export default function CourseExplorer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isDark, setIsDark] = useState(false);
  const [enrolledIds, setEnrolledIds] = useState(new Set());

  const filteredCourses = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;
      const matchesSearch =
        !term ||
        course.title.toLowerCase().includes(term) ||
        course.instructor.toLowerCase().includes(term) ||
        course.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  function handleEnroll(id) {
    setEnrolledIds((prev) => new Set(prev).add(id));
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 font-body transition-colors duration-200 dark:bg-slate-900">
        {/* Hero */}
        <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto max-w-6xl px-6 py-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                  <GraduationCap size={14} /> Course Explorer
                </span>
                <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  Find your next skill.
                </h1>
                <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-slate-400">
                  {courses.length} hand-picked courses across {categories.length - 1}{" "}
                  categories, taught by working practitioners.
                </p>
              </div>
              <ThemeToggle isDark={isDark} onToggle={() => setIsDark((d) => !d)} />
            </div>

            <div className="mt-6 max-w-xl">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
            </div>
            <div className="mt-4">
              <CategoryFilter
                categories={categories}
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />
            </div>
          </div>
        </header>

        {/* Results */}
        <main className="mx-auto max-w-6xl px-6 py-10">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {filteredCourses.length}{" "}
              {filteredCourses.length === 1 ? "course" : "courses"} found
            </p>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
              <SearchX size={28} className="text-slate-400" />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No courses match "{searchTerm}". Try a different search or
                category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  enrolled={enrolledIds.has(course.id)}
                  onEnroll={handleEnroll}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
