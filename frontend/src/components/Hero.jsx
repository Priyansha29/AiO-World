import ElsewhereHero from './ui/elsewhere-hero'

const LINKS = [
  { label: 'Subjects', href: '#/learn/subjects' },
  { label: 'Learn', href: '#/learn' },
  { label: 'Career', href: '#/career' },
  { label: 'Fun', href: '#/fun' },
  { label: 'Tools', href: '#/tools' },
  { label: 'Sidequests', href: '#/sidequests' },
]

export default function Hero() {
  return (
    <ElsewhereHero
      brand="AiO World"
      style={{ background: "radial-gradient(ellipse at 72% 100%, #926644 0%, #374839 35%, #101b19 75%)", minHeight: 620 }}
      links={LINKS}
      navCta={{ label: 'Explore', href: '#explore' }}
      headline="What do you want to do today?"
      subline="Pick a subject for revision notes and video lessons, find a free certificate or prepare for your first job."
      primaryCta={{ label: 'Student resources', href: '#/learn/resources' }}
      listenLabel="Listen"
      listenOffLabel="Pause sound"
      soundHint="Turn on soundscape"
      signature={{
        name: 'AiO World',
        url: '#top',
      }}
    />
  )
}
