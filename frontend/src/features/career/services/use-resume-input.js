import { useRef, useState } from 'react'

export function useResumeInput() {
  const [resumeText, setResumeText] = useState('')
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const revision = useRef(0)

  // Typing, resetting or choosing a second file supersedes any pending read.
  function replaceText(text) {
    revision.current++
    setResumeText(text)
    setFile(null)
    setError('')
    setResult(null)
    setLoading(false)
  }

  async function extractFromFile(input) {
    if (!input) return
    const id = ++revision.current
    setLoading(false)
    setResult(null)
    setError('')
    setFile(null)
    if (input.type !== 'application/pdf' && !/\.pdf$/i.test(input.name)) {
      setError('Choose a PDF file or paste your resume below.')
      return
    }
    if (input.size > 5 * 1024 * 1024) {
      setError('Choose a PDF under 5 MB or paste your resume below.')
      return
    }
    setLoading(true)
    try {
      const { readResume } = await import('./resume-pdf')
      const text = await readResume(input)
      if (revision.current !== id) return
      if (!text) {
        setError('No readable text found. If this is a scan, paste the text below.')
        return
      }
      setFile(input)
      setResumeText(text)
    } catch {
      if (revision.current === id) setError('Could not read this PDF. Try an unlocked PDF or paste the text below.')
    } finally {
      if (revision.current === id) setLoading(false)
    }
  }

  function onFileChange(event) {
    extractFromFile(event.target.files[0])
    event.target.value = ''
  }

  return { resumeText, replaceText, file, error, setError, loading, result, setResult, extractFromFile, onFileChange }
}
