// Directory topics group related collections. Section keys also drive hub routes.
export const COLLECTIONS = {
  study: { label: 'Study & exams', topic: 'Study & exams' },
  playlists: { label: 'YouTube playlists', topic: 'YouTube' },
  courses: { label: 'Courses', topic: 'Courses' },
  certifications: { label: 'Certifications', topic: 'Courses' },
  research: { label: 'Research & writing', topic: 'Research' },
  scholarships: { label: 'Scholarships', topic: 'Scholarships' },
  tech: { label: 'Technology', topic: 'Tech & DSA' },
  dsa: { label: 'DSA', topic: 'Tech & DSA' },
  tools: { label: 'Student tools', topic: 'Tools' },
  interviews: { label: 'Interviews', topic: 'Career' },
  'hiring-insights': { label: 'Hiring Insights', topic: 'Career' },
  'resume-tips': { label: 'Resume Tips', topic: 'Career' },
  projects: { label: 'Projects', topic: 'Career' },
  jobs: { label: 'Jobs', topic: 'Career' },
  internships: { label: 'Internships', topic: 'Career' },
  freelance: { label: 'Freelance', topic: 'Career' },
  events: { label: 'Events', topic: 'Career' },
}

export const TOPICS = [...new Set(Object.values(COLLECTIONS).map(({ topic }) => topic))]
