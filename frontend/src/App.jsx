import { lazy, Suspense } from 'react'
import Home from './pages/Home'
import FunPage from './features/play/pages/FunPage'
import AllWebsitesPage from './features/play/pages/AllWebsitesPage'
import GuessWhoPage from './features/play/pages/GuessWhoPage'
import PlatformPage from './components/platform/PlatformPage'
import SoundscapePage from './features/play/pages/SoundscapePage'
import Demo from './components/ui/demo'
import CursorTrail from './components/CursorTrail'
import { findPlatformSection } from './components/platform/platform-data'
import { useHashRoute } from './router/hash-router'

const CollegeSetupPage = lazy(() => import('./features/campus/pages/CollegeSetupPage'))
const CampusHubPage = lazy(() => import('./features/campus/pages/CampusHubPage'))
const SidequestsPage = lazy(() => import('./features/sidequests/pages/SidequestsPage'))
const RoadmapDetailPage = lazy(() => import('./features/career/pages/RoadmapDetailPage'))
const LibraryPage = lazy(() => import('./features/learn/library/pages/LibraryPage'))
const BookReaderPage = lazy(() => import('./features/learn/library/pages/BookReaderPage'))
const MyLibraryPage = lazy(() => import('./features/learn/library/pages/MyLibraryPage'))
const SubjectsPage = lazy(() => import('./features/learn/subjects/pages/SubjectsPage'))
const ResumeBuilderPage = lazy(() => import('./features/career/pages/ResumeBuilderPage'))
const AtsScannerPage = lazy(() => import('./features/career/pages/AtsScannerPage'))
const ResumeRoosterPage = lazy(() => import('./features/career/pages/ResumeRoosterPage'))
const CompaniesPage = lazy(() => import('./features/career/pages/CompaniesPage'))
const ToolsPage = lazy(() => import('./features/tools/pages/ToolsPage'))
const ToolPage = lazy(() => import('./features/tools/pages/ToolPage'))
const CareerPage = lazy(() => import('./features/career/pages/CareerPage'))
const ResourcePage = lazy(() => import('./features/resources/ResourcePage'))
const NotesPage = lazy(() => import('./features/learn/notes/NotesPage'))
const SubjectDetailPage = lazy(() => import('./features/learn/subjects/pages/SubjectDetailPage'))

function renderRoute(route) {
  const roadmapMatch = route.match(/^\/career\/roadmaps\/([\w-]+)$/)
  const companyMatch = route.match(/^\/career\/companies\/(.+)$/)
  const libraryBookMatch = route.match(/^\/learn\/library\/book\/([\w-]+)$/)
  const subjectMatch = route.match(/^\/learn\/subjects\/([\w-]+)$/)
  const toolMatch = route.match(/^\/tools\/([\w-]+)$/)

  if (route === '/setup') return <CollegeSetupPage />
  if (route === '/campus') return <CampusHubPage />
  if (route === '/play/guess-who') return <GuessWhoPage />
  if (route === '/soundscape' || route === '/focus' || route === '/elsewhere') return <SoundscapePage />
  if (route === '/demo') return <Demo />
  if (route === '/play') return <FunPage />
  if (route === '/fun/websites') return <AllWebsitesPage />
  // Legacy collection routes (incl. the removed "smart websites" concept) funnel
  // back to the mood-based homepage so no links or bookmarks break.
  const funCollectionMatch = route.match(/^\/fun\/([\w-]+)$/)
  if (funCollectionMatch || route === '/fun') return <FunPage />
  if (route === '/sidequests') return <SidequestsPage />
  if (route === '/learn/library') return <LibraryPage />
  if (route === '/learn/library/my-library') return <MyLibraryPage />
  if (libraryBookMatch) return <BookReaderPage key={route} bookId={libraryBookMatch[1]} />
  if (route === '/learn/notes') return <NotesPage />
  if (route === '/learn/subjects') return <SubjectsPage />
  if (subjectMatch) return <SubjectDetailPage subjectId={subjectMatch[1]} />
  if (route === '/learn') return <PlatformPage platformKey="learn" />
  if (route === '/career/resume') return <ResumeBuilderPage />
  if (route === '/career/ats-scanner') return <AtsScannerPage />
  if (route === '/career/resume-rooster') return <ResumeRoosterPage />
  if (route === '/career/companies') return <CompaniesPage key="companies-root" />
  if (companyMatch) return <CompaniesPage key={`company-${companyMatch[1]}`} initialCompany={companyMatch[1]} />
  if (route === '/career/roadmaps') return <CareerPage />
  if (roadmapMatch) return <RoadmapDetailPage roadmapId={roadmapMatch[1]} />
  if (route === '/career') return <PlatformPage platformKey="career" />
  if (route === '/tools') return <ToolsPage />
  if (toolMatch) return <ToolPage key={route} toolId={toolMatch[1]} />

  const section = findPlatformSection(route)
  if (section) return <ResourcePage key={route} {...section} />
  return <Home />
}

function App() {
  const route = useHashRoute()

  return (
    <>
      <CursorTrail />
      <Suspense fallback={<p className="pf-shell" role="status">Loading…</p>}>
        {renderRoute(route)}
      </Suspense>
    </>
  )
}

export default App