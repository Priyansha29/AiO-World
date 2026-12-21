<h1 align="center">AiO World</h1>

<p align="center">
  A student workspace for revision, placement practice and semester planning.<br>
  <strong>No sign-up required.</strong>
</p>

<p align="center">
  <strong><a href="https://aio-world.vercel.app/">Open AiO World</a></strong> ·
  <a href="#student-guide">Student guide</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#contribute">Contribute</a>
</p>

<a href="https://aio-world.vercel.app/learn/resources">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/resources-obsidian.png">
    <img src="docs/images/resources-paper.png" width="100%" alt="AiO World resource directory with subject and access filters, OpenStax textbooks, the National Scholarship Portal and SWAYAM courses">
  </picture>
</a>

## Student guide

Search for `CN notes` in [Student resources](https://aio-world.vercel.app/learn/resources). Open the Computer Networks guide and predict what happens to packet delay when bandwidth doubles. Choose **Reveal answer** to check your reasoning, then download the sheet as Markdown or print it to PDF.

| What do you want to do? | Where to start |
| --- | --- |
| Revise for an exam | [48 subject guides](https://aio-world.vercel.app/learn/subjects) pair worked examples with self-checks. Browse the [library](https://aio-world.vercel.app/learn/library) and [take notes](https://aio-world.vercel.app/learn/notes). |
| Find a course or funding | Search [191 resources](https://aio-world.vercel.app/learn/resources), including [41 English and Hindi playlists](https://aio-world.vercel.app/learn/playlists) and 16 courses listed with [free certificates](https://aio-world.vercel.app/learn/certificates). Explore [scholarships](https://aio-world.vercel.app/learn/scholarships). |
| Prepare for placements | Choose from [15 career roadmaps](https://aio-world.vercel.app/career/roadmaps). Try [18 practice questions](https://aio-world.vercel.app/career/placement-prep) across DSA, SQL, system design and interviews, or [practise by company](https://aio-world.vercel.app/career/companies). |
| Apply for an internship | [Build a résumé](https://aio-world.vercel.app/career/resume), [compare it with a job description](https://aio-world.vercel.app/career/ats-scanner) and [browse internships](https://aio-world.vercel.app/career/internships). |
| Plan the semester | Check [attendance](https://aio-world.vercel.app/tools/attendance-calculator), model a [target CGPA](https://aio-world.vercel.app/tools/cgpa-calculator) or open [all 21 tools](https://aio-world.vercel.app/tools) for grading, coding, networking and conversions. |
| Focus or take a break | Turn on the [ambient soundscape](https://aio-world.vercel.app/focus), [explore by mood](https://aio-world.vercel.app/fun) or pick a [solo sidequest](https://aio-world.vercel.app/sidequests) from 51 activities across 32 interests. |

Use the palette button to switch between **Obsidian**, **Paper**, **Ocean**, **Twilight**, **Ember** and **Forest**. For a one-minute break, try searching for `chai` in Student resources.

### Try a question here

In the [DBMS guide](https://aio-world.vercel.app/learn/subjects/dbms), Asha has two enrolments and Ravi has none. Given `students(id, name)` and `enrolments(enrolment_id, student_id)`, how would you count enrolments for **every** student, including Ravi?

<details>
<summary>Hint</summary>

Start with the students table. Which join keeps a student when there is no matching enrolment?

</details>

<details>
<summary>Reveal the query and explanation</summary>

```sql
SELECT s.name, COUNT(e.enrolment_id) AS enrolments
FROM students AS s
LEFT JOIN enrolments AS e ON e.student_id = s.id
GROUP BY s.id, s.name
ORDER BY s.name;
```

The left join keeps Ravi's row. Its enrolment ID is `NULL`, so `COUNT(e.enrolment_id)` returns **0** for Ravi and **2** for Asha. Using `COUNT(*)` would count Ravi's unmatched row as one enrolment.

[Continue with SQL practice →](https://aio-world.vercel.app/career/placement-prep)

</details>

## Run locally

These steps were tested with **Node.js 24** and **npm 11**. Each app has its own lockfile. The default setup needs no database, API key or environment file.

**Terminal 1 · Clone the project and start the API**

```bash
git clone https://github.com/Priyansha29/AiO-World.git
cd AiO-World
npm --prefix backend ci
npm --prefix backend run build
npm --prefix backend start
```

**Terminal 2 · Start the frontend from the repository root**

```bash
npm --prefix frontend ci
npm --prefix frontend run dev
```

Open [localhost:5173](http://localhost:5173/). The [proxied health endpoint](http://localhost:5173/api/health) should return JSON with `status` set to `ok`. This verifies that Vite can reach Express on port `5000`.

For automatic backend restarts during development, use `npm --prefix backend run dev` in place of the build and start commands.

<details>
<summary>Optional configuration and troubleshooting</summary>

- **Port 5000 is busy.** Copy [backend/.env.example](backend/.env.example) to `backend/.env`. Set `PORT` there and update the `/api` proxy target in [vite.config.js](frontend/vite.config.js). Restart both servers.
- **Sidequests or currency rates fail locally.** Compare [Express health](http://localhost:5000/api/health) with [Vite health](http://localhost:5173/api/health). If only the second fails, check the proxy target. Currency rates also need internet access.
- **Hosting your own PDFs.** Copy [frontend/.env.example](frontend/.env.example) to `frontend/.env.local`. Public class notes use `VITE_SUPABASE_URL` and the `Files` bucket. The library file reader also checks `VITE_SUPABASE_ANON_KEY` and uses the `library` bucket. Keep private keys out of browser-visible `VITE_*` variables.

</details>

## How it works

The [React 19 frontend](frontend/src/App.jsx) uses Vite 8 and Tailwind CSS 4. Subject guides, practice questions and calculator logic ship with the app. The [Express 5 API](backend/src/app.ts) is written in TypeScript. Vite proxies `/api` locally, and Vercel forwards the same requests in production.

| Endpoint | Purpose |
| --- | --- |
| [`GET /api/health`](https://aio-world.vercel.app/api/health) | Check the service status and timestamp. |
| [`GET /api/sidequests/activities`](https://aio-world.vercel.app/api/sidequests/activities) | Load the shared catalogue of activities and interests. |
| [`GET /api/currency/rates?base=USD`](https://aio-world.vercel.app/api/currency/rates?base=USD) | Fetch a USD-based rate table from [ExchangeRate-API](https://www.exchangerate-api.com/). The server caches it for ten minutes. |

**Browser storage.** Notes, bookmarks, résumé drafts, progress and theme preferences stay in the current browser profile. They do not sync across devices. Use **Export all (.md)** in [My notes](https://aio-world.vercel.app/learn/notes) before clearing site data.

**Résumé checks.** The scanner reads text-based PDFs up to 5 MB locally with PDF.js. For scans, paste the text. The score estimates keyword coverage, structure, formatting and clarity. Employers use their own criteria.

**External content.** Company questions load directly from [liquidslr’s public dataset](https://github.com/liquidslr/leetcode-company-wise-problems). Course providers set certificate requirements and fees. Optional verification or academic credit may cost extra.

### Deploy on Vercel

The [student site](https://aio-world.vercel.app/) and [API](https://ai-o-world-i11n.vercel.app/) run as separate Vercel projects.

1. Deploy [backend/](backend/) as Express with [src/app.ts](backend/src/app.ts) as the entry point.
2. Replace the API domain in [frontend/vercel.json](frontend/vercel.json) with your own. Keep the `/api/:path*` suffix.
3. Deploy [frontend/](frontend/) as Vite with `npm run build` and output directory `dist`.

Check `/api/health` on the **frontend domain**, then open `/tools/attendance-calculator` directly and refresh. The first check tests the API proxy. The second checks that deep links reach the app.

## Contribute

A useful first contribution is a resource you have tried yourself. Link to the original provider, explain what a student should do first and verify the access terms. Keep existing IDs stable so saved links continue to work.

| Change | Start here |
| --- | --- |
| Add a course, reading or playlist | [Resources](frontend/src/features/resources/resources.js) · [Extra courses](frontend/src/features/resources/supplements.js) · [Playlists](frontend/src/features/resources/playlists.js) · [Collection keys](frontend/src/features/resources/sections.js) |
| Improve a revision sheet | [Subject keys](frontend/src/shared/taxonomy.js) · [Worked examples and self-checks](frontend/src/features/learn/subjects/data/guides.js) |
| Add placement practice | [Questions and hints](frontend/src/features/career/domain/placement.js) · [Roadmaps](frontend/src/features/career/data/roadmaps.js) |
| Add a calculator | [Calculation logic](frontend/src/features/tools/domain/) · [Tool catalogue](frontend/src/features/tools/data/tools-data.jsx) · [Component registry](frontend/src/features/tools/data/tool-registry.js) |
| Add a solo activity | [Activity data](backend/src/modules/sidequests/data/content.seed.ts) · [Interest list](backend/src/modules/sidequests/data/interests.seed.ts) |

Run the checks from the repository root before opening a pull request against `main`. Include the route you tested and a screenshot for visible changes.

```bash
npm --prefix frontend test
npm --prefix backend test
npm --prefix frontend run lint
npm --prefix backend run typecheck
npm --prefix frontend run build
npm --prefix backend run build
```

The [catalogue tests](frontend/test/learn/resources.test.js) check IDs, URL format and subject coverage. Open each new link yourself to confirm the destination and any certificate terms.

---

Built by [Priyansha Gour](https://github.com/Priyansha29) and [Harman Jassal](https://github.com/Harmann60) · [MIT License](LICENSE)
