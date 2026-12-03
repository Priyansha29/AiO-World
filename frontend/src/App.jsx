import Home from './pages/Home'
import CollegeSetupPage from './features/campus/pages/CollegeSetupPage'
import CampusHubPage from './features/campus/pages/CampusHubPage'
import FunPage from './features/play/pages/FunPage'
import AllWebsitesPage from './features/play/pages/AllWebsitesPage'
import GuessWhoPage from './features/play/pages/GuessWhoPage'
import SidequestsPage from './features/sidequests/pages/SidequestsPage'
import CareerPage from './features/career/pages/CareerPage'
import RoadmapDetailPage from './features/career/pages/RoadmapDetailPage'
import LibraryPage from './features/learn/library/pages/LibraryPage'
import BookReaderPage from './features/learn/library/pages/BookReaderPage'
import MyLibraryPage from './features/learn/library/pages/MyLibraryPage'
import SubjectsPage from './features/learn/subjects/pages/SubjectsPage'
import SubjectDetailPage from './features/learn/subjects/pages/SubjectDetailPage'
import PlatformPage from './components/platform/PlatformPage'
import ResumeBuilderPage from './features/career/pages/ResumeBuilderPage'
import AtsScannerPage from './features/career/pages/AtsScannerPage'
import ResumeRoosterPage from './features/career/pages/ResumeRoosterPage'
import CompaniesPage from './features/career/pages/CompaniesPage'
import ToolsPage from './features/tools/pages/ToolsPage'
import ToolPage from './features/tools/pages/ToolPage'
import SoundscapePage from './features/play/pages/SoundscapePage'
import Demo from './components/ui/demo'
import CursorTrail from './components/CursorTrail'
import { findPlatformSection } from './components/platform/platform-data'
import { useHashRoute } from './router/hash-router'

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
  if (libraryBookMatch) return <BookReaderPage bookId={libraryBookMatch[1]} />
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
  if (toolMatch) return <ToolPage toolId={toolMatch[1]} />

  const section = findPlatformSection(route)
  if (section) return <PlatformPage platformKey={section.platform.key} sectionKey={section.section.key} />
  return <Home />
}

function App() {
  const route = useHashRoute()

  return (
    <>
      <CursorTrail />
      {renderRoute(route)}
    </>
  )
}

export default App