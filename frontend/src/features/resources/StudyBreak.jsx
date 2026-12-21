import { useEffect, useState } from 'react'
import { SUBJECTS } from '../../shared/taxonomy'
import { GUIDES } from '../learn/subjects/data/guides'

function TeaBreak() {
  const [seconds, setSeconds] = useState(60)
  const [until, setUntil] = useState(null)

  useEffect(() => {
    if (!until) return
    const tick = () => {
      const left = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      setSeconds(left)
      if (left === 0) setUntil(null)
    }
    const timer = setInterval(tick, 250)
    return () => clearInterval(timer)
  }, [until])

  return (
    <>
      <svg className="tea-cup" viewBox="0 0 120 108" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
          <path className="steam" d="M36 32q-8-6 0-13t0-13"/>
          <path className="steam" d="M54 32q-8-6 0-13t0-13"/>
          <path className="steam" d="M72 32q-8-6 0-13t0-13"/>
          <path d="M87 49h8q28 13-10 27M13 95h88"/>
        </g>
        <path fill="currentColor" d="M20 43h70q0 45-35 45T20 43Z"/>
        <path fill="#37291c" d="M54 74q-19-13-8-18 5-2 8 3 4-5 8-3 11 5-8 18"/>
      </svg>
      <div>
        <h2>Chai break <span role="timer">{seconds === 60 ? '1:00' : '0:' + String(seconds).padStart(2, '0')}</span></h2>
        <p role="status">{seconds ? 'Put your screen aside for a minute. Your notes can wait.' : 'Time’s up. What is one thing you remember from your last lesson?'}</p>
        <button onClick={() => {
          if (until) return setUntil(null)
          if (!seconds) setSeconds(60)
          setUntil(Date.now() + (seconds || 60) * 1000)
        }}>{until ? 'Pause' : seconds === 60 ? 'Start break' : seconds ? 'Resume' : 'Another minute'}</button>
      </div>
    </>
  )
}

function Recall() {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * SUBJECTS.length))
  const [shown, setShown] = useState(false)
  const subject = SUBJECTS[index]
  const card = GUIDES[subject.key]

  return (
    <div>
      <strong>42 · Mystery question · {subject.label}</strong>
      <p>{card.example}</p>
      <h2>{card.question}</h2>
      {shown && <p role="status">{card.answer}</p>}
      <button aria-expanded={shown} onClick={() => setShown(!shown)}>{shown ? 'Hide answer' : 'Check answer'}</button>
      <button onClick={() => {
        setShown(false)
        setIndex((index + 1 + Math.floor(Math.random() * (SUBJECTS.length - 1))) % SUBJECTS.length)
      }}>Next question</button>
      <a href={'#/learn/subjects/' + subject.key}>Read the notes →</a>
    </div>
  )
}

export default function StudyBreak({ code }) {
  return <aside className="study-break">{code === 'chai' ? <TeaBreak /> : <Recall />}</aside>
}
