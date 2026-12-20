# Learn · Subjects (`/learn/subjects`)

The index reads subject groups, descriptions and skills from `src/shared/taxonomy.js`. Search results show the number of resources for each subject.

## Routes

- `/learn/subjects` lists subjects grouped by discipline.
- `/learn/subjects/:subjectId` shows resource cards, related books, roadmaps and any configured class notes. **Take notes** preselects the subject in the personal notebook.
- `/learn/resources` searches the entire directory and includes bookmarks from subject pages.

## Study notes (live, from Supabase Storage)

The detail page’s "Class notes" section renders a subject's notes as
open-in-new-tab PDF links, straight from the public **`Files`** bucket
(`Subjects/<Subject Name>/`). The bucket is public, so links work with only the
project URL and no API key or server config.

- `data/notes.js` — the small manifest of what is hosted: `SUBJECT_NOTES`
  keyed by subject ID, each with a `folder` (defaults to the taxonomy label)
  and the `files` in it. **Adding a note is one line here + an upload to the
  folder** — the page picks both up automatically.
- `services/notes.js` — the only place that knows about Supabase:
  `hasNotesConfigured()`, `getNoteUrl(folder, name)`, `getSubjectNotes(subject)`
  builds public URLs from `VITE_SUPABASE_URL` (see `.env.example`).
- Without `VITE_SUPABASE_URL`, or with no note listed, the class PDF section is omitted. Directory links and the personal notebook work independently.

## How it is organised

```
features/learn/subjects/
  domain/subjects.js     taxonomy → catalogue adapter (records, filters, order)
  data/notes.js          manifest of hosted note PDFs per subject
  services/notes.js      Supabase storage seam → public note URLs
  pages/SubjectsPage.jsx       the index page
  pages/SubjectDetailPage.jsx  the detail page (composes CatalogDetail)
  subjects.css           all styles, scoped under .sbj-page
```

The index page composes `CatalogExplorer` (search + chips + grouped grid +
empty states) and the detail page composes `CatalogDetail`. Both components are
shared foundation code; this module is pure data-derivation and page wiring.

## Adding subjects and resources

Add subjects and their groups to `src/shared/taxonomy.js`. Assign each subject to at least two entries in `features/resources/resources.js` using its stable key. Book categories use the shared legacy mapping. Specific book and roadmap associations live in `SubjectDetailPage.jsx`.

## Rules

- Subjects, groups and skills come solely from `src/shared/taxonomy.js`.
- Link only to real learning materials. Omit empty sections.
- The only outside service is Supabase Storage for hosted note PDFs, reached
  exclusively through the `data/notes.js` manifest + `services/notes.js`
  (env var for the URL, no raw URLs or credentials in components). No backend,
  database, auth or scraping.
- Never touch the LOCKED `/play` section or shared `Navbar.jsx`.