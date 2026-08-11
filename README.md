# Course Explorer

A reusable-component course catalog built for the React Workshop Challenge.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Project structure

```
src/
  components/     Small, reusable, presentational pieces
    Badge.jsx          one component, 3 color variants via props
    Button.jsx          one component, 4 variants + 2 sizes via props
    Rating.jsx           stars + score + review count
    DifficultyMeter.jsx  3-dot signature element (Beginner/Intermediate/Advanced)
    SearchBar.jsx         controlled input, lifts state up via onChange
    CategoryFilter.jsx    maps over `categories` — no hardcoded chips
    ThemeToggle.jsx       dark mode switch
    CourseCard.jsx         composes all of the above; renders ANY course object
  data/
    courses.js       the dataset — 8 courses, each with different values
  pages/
    CourseExplorer.jsx  owns state (search, category, dark mode, enrollment)
                          and does the filtering + map() over courses
  App.jsx             just renders the page
  index.css            Tailwind + Google Fonts import
```

## How this maps to the rubric

- **Reusability**: `CourseCard` is written once and rendered 8 times with
  different props. `Badge` and `Button` are each used 3+ times with
  different `variant` props instead of separate components.
- **Props**: every visible detail on a card (title, price, rating, image
  gradient, difficulty, etc.) is passed down from `data/courses.js`, never
  hardcoded inside a component.
- **map()**: `CourseExplorer.jsx` filters the dataset with `useMemo`, then
  `filteredCourses.map(course => <CourseCard ... />)` renders the grid.
  `CategoryFilter` also builds its chips with `categories.map(...)`.
- **Interaction**: search and category filtering are wired up live (not
  UI-only), the "Enroll Now" button flips to a confirmed state per card,
  and dark mode toggles a `dark` class on the root wrapper.
- **No external images**: each course's thumbnail is a CSS gradient plus a
  `lucide-react` icon keyed off `course.icon`, so there are no broken
  image links and every category gets a distinct look.

## Note on using AI for this workshop

The brief says to use AI to *understand* concepts, not to hand in
something nobody on the team can explain. Before submitting, walk through
`CourseCard.jsx` and `CourseExplorer.jsx` together and make sure everyone
can explain: why `CourseCard` only needs one `course` prop, how the
`useMemo` filter works, and how you'd add a 9th course or a new Badge
variant. That's genuinely the fastest way to be able to defend the project
live if you're asked about it.
