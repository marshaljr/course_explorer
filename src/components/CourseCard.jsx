import {
  BrainCircuit,
  Briefcase,
  Camera,
  Clock,
  Code2,
  Database,
  Palette,
  Smartphone,
  TrendingUp,
  Users,
} from "lucide-react";
import Badge from "./Badge.jsx";
import Rating from "./Rating.jsx";
import DifficultyMeter from "./DifficultyMeter.jsx";
import Button from "./Button.jsx";

// Maps the icon name stored in data/courses.js to an actual component.
const ICONS = {
  Code2,
  Database,
  Palette,
  TrendingUp,
  Smartphone,
  BrainCircuit,
  Briefcase,
  Camera,
};

function formatStudents(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n;
}

/**
 * Renders a single course. Every field comes from the `course` prop, so
 * this one component is reused for all 8+ courses and can display any
 * combination of data without ever being duplicated.
 */
export default function CourseCard({ course, enrolled, onEnroll }) {
  const Icon = ICONS[course.icon] ?? Code2;
  const discountPct = Math.round(
    (1 - course.price / course.originalPrice) * 100
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-800/60">
      {/* Thumbnail: gradient + icon, no external image dependency */}
      <div
        className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${course.gradient}`}
      >
        <Icon
          size={44}
          strokeWidth={1.5}
          className="text-white/90 transition-transform duration-300 group-hover:scale-110"
        />
        {course.bestseller && (
          <div className="absolute left-3 top-3">
            <Badge variant="bestseller">Bestseller</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Badge variant="category">{course.category}</Badge>

        <h3 className="font-display text-base font-semibold leading-snug text-slate-900 dark:text-white">
          {course.title}
        </h3>

        <p className="line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
          {course.description}
        </p>

        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
          {course.instructor}
        </p>

        <Rating rating={course.rating} reviews={course.reviews} />

        <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
          <span className="flex items-center gap-1">
            <Clock size={13} /> {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Users size={13} /> {formatStudents(course.students)} students
          </span>
          <DifficultyMeter level={course.difficulty} />
        </div>

        <div className="mt-1 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-700">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-lg font-bold text-slate-900 dark:text-white">
              ${course.price}
            </span>
            <span className="font-mono text-xs text-slate-400 line-through">
              ${course.originalPrice}
            </span>
          </div>
          <Badge variant="discount">{discountPct}% off</Badge>
        </div>

        <Button
          variant={enrolled ? "success" : "primary"}
          className="mt-1 w-full"
          onClick={() => onEnroll(course.id)}
          disabled={enrolled}
        >
          {enrolled ? "Enrolled ✓" : "Enroll Now"}
        </Button>
      </div>
    </article>
  );
}
