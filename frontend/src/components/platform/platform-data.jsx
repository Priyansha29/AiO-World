import { COLLECTIONS } from '../../features/resources/sections'

/** Small stroke icon set keyed by section. Keep each glyph a simple path. */
export const SECTION_ICONS = {
  resources: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2zM12 6v15" />
    </svg>
  ),
  scholarships: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 8l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 8v8" />
    </svg>
  ),
  research: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
      <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
    </svg>
  ),
  subjects: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  ),
  notes: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 3h9l4 4v14H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h5" />
      <path d="M9 13h6M9 17h6" />
    </svg>
  ),
  courses: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  ),
  certifications: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="9" r="5" />
      <path d="m9 13-2 8 5-3 5 3-2-8" />
    </svg>
  ),
  library: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
      <path d="M19 18H6a2 2 0 0 0-2 2" />
      <path d="M9 7h6" />
    </svg>
  ),
  dsa: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m4 18 5-6 4 4 7-9" />
      <path d="M15 7h5v5" />
    </svg>
  ),
  roadmaps: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="M6 8v6a4 4 0 0 0 4 4" />
      <path d="M18 8v4" />
    </svg>
  ),
  interviews: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12Z" />
      <path d="M8.5 10h.01M12 10h.01M15.5 10h.01" />
    </svg>
  ),
  companies: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4" y="7" width="16" height="13" rx="1" />
      <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      <path d="M4 12h16" />
    </svg>
  ),
  resume: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 3h9l4 4v14H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h5" />
      <path d="M9 12h6M9 15.5h6M9 8.5h2" />
    </svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3v8" />
      <path d="m4 13 8 8 8-8" />
      <path d="M12 21V11" />
    </svg>
  ),
  jobs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="8" width="18" height="11" rx="1" />
      <path d="M9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M3 13h18" />
    </svg>
  ),
  internships: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m3 9 9-5 9 5-9 5-9-5Z" />
      <path d="M6 11.5V16c0 1.5 3.5 3 6 3s6-1.5 6-3v-4.5" />
      <path d="M21 9v7" />
    </svg>
  ),
  'hiring-insights': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 19V6" />
      <path d="M4 19h16" />
      <path d="m6 14 4-4 3 2 6-6" />
      <path d="M15 6h4v4" />
    </svg>
  ),
  'ats-scanner': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 3h8l4 4v14H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M15 3v4h4" />
      <path d="M9 11h6M9 14h4" />
      <circle cx="16" cy="18" r="2.5" />
      <path d="m18 20 2 2" />
    </svg>
  ),
  'resume-tips': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3 11.2c.6.4 1 1.1 1 1.8h4c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />
    </svg>
  ),
  freelance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4" y="5" width="16" height="11" rx="1" />
      <path d="M2 19h20" />
      <path d="M12 16v3" />
    </svg>
  ),
  events: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M8 3v4M16 3v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  ),
}

SECTION_ICONS['placement-prep'] = SECTION_ICONS.interviews
SECTION_ICONS.playlists = SECTION_ICONS.courses
SECTION_ICONS.certificates = SECTION_ICONS.certifications

// Each hub and its navigation share a single list. Directory sections reuse
// the collection labels, while dedicated pages supply their own labels.
function section(platform, key, desc, label = COLLECTIONS[key]?.label) {
  return { key, label, desc, href: `/${platform}/${key}` }
}

const learn = (...args) => section('learn', ...args)
const career = (...args) => section('career', ...args)

export const PLATFORMS = [
  {
    key: 'learn',
    label: 'Learn',
    title: 'What are you studying?',
    tagline: 'Find a textbook, practise a problem or keep your revision notes in one place.',
    sections: [
      learn('resources', 'Search textbooks, exam papers, tools and opportunities. Save useful links for later.', 'Student resources'),
      learn('subjects', 'Revise a concept, try a self-check and download the notes for each subject.', 'Subject notes'),
      learn('playlists', 'Choose a video series by subject and language. Open the full playlist on YouTube.'),
      learn('certificates', 'Earn a free course certificate by completing the provider’s requirements. Paid verification may be optional.', 'Free certificates'),
      learn('notes', 'Write, search and export your own study notes on this device.', 'Notes'),
      learn('study', 'Find textbooks, virtual labs and past papers for school and university exams.'),
      learn('courses', 'Choose a course by subject and try the first lesson before committing.'),
      learn('certifications', 'Compare professional credentials and exam fees before you enrol.', 'Other credentials'),
      learn('scholarships', 'Find funding in India and abroad. Check eligibility and deadlines with the provider.'),
      learn('research', 'Find papers, explore datasets and format citations for your next assignment.'),
      learn('library', 'Read books and keep a personal reading list.', 'Library'),
      learn('dsa', 'Visualise an algorithm, solve a problem and review its complexity.'),
    ],
  },
  {
    key: 'career',
    label: 'Career',
    title: 'Plan your next step.',
    tagline: 'Explore roles, practise for interviews and find opportunities to put your skills to work.',
    sections: [
      career('roadmaps', 'Fifteen career paths and tech tracks, stage by stage.', 'Roadmaps'),
      career('placement-prep', 'Try coding, SQL, system design and interview questions with hints and self-checks.', 'Placement prep'),
      career('interviews', 'Prepare examples and rehearse common questions for your next interview.'),
      career('hiring-insights', 'Compare job requirements with your skills and try a sample task.'),
      career('companies', 'Browse coding practice questions by company.', 'Companies'),
      career('resume', 'Build a resume and export it as a PDF.', 'Resume'),
      career('ats-scanner', 'Compare your resume with a job description.', 'ATS Scanner'),
      career('resume-tips', 'Improve your CV layout and describe your work with specific examples.'),
      career('resume-rooster', 'Check your resume for weak or unclear bullet points.', 'Resume Rooster'),
      career('projects', 'Pick a project brief and create a portfolio piece using the linked materials.'),
      career('jobs', 'Search job boards for current openings and verify the terms with each employer.'),
      career('internships', 'Explore industry, research and public policy programmes. Check dates at the source.'),
      career('freelance', 'Estimate a project, define your offer and check platform rules and fees.'),
      career('events', 'Find competitions, hackathons and workshops on organisers’ calendars.'),
    ],
  },
]

export function findPlatformSection(route) {
  for (const platform of PLATFORMS) {
    const section = platform.sections.find((entry) => entry.href === route)
    if (section) return { platform, section }
  }
  return null
}
