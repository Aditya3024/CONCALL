import React, { useState } from 'react'

const styles = {
  page: {
    minHeight: '100vh',
    fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    background: 'linear-gradient(180deg, #0b1220 0%, #111827 100%)',
    color: '#e5e7eb',
    padding: '48px 16px',
  },
  container: { maxWidth: 820, margin: '0 auto' },
  header: { marginBottom: 32 },
  title: { fontSize: 32, fontWeight: 700, margin: 0 },
  subtitle: { color: '#9ca3af', marginTop: 8 },
  card: {
    background: '#111827',
    border: '1px solid #1f2937',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
  },
  label: { display: 'block', fontSize: 14, color: '#9ca3af', marginBottom: 8 },
  textarea: {
    width: '100%',
    minHeight: 220,
    background: '#0b1220',
    color: '#e5e7eb',
    border: '1px solid #1f2937',
    borderRadius: 8,
    padding: 12,
    fontFamily: 'inherit',
    fontSize: 14,
    resize: 'vertical',
    boxSizing: 'border-box',
  },
  button: {
    background: '#2563eb',
    color: 'white',
    border: 0,
    borderRadius: 8,
    padding: '10px 16px',
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 12,
  },
  buttonDisabled: { background: '#374151', cursor: 'not-allowed' },
  error: { color: '#fca5a5', marginTop: 12 },
  output: { whiteSpace: 'pre-wrap', lineHeight: 1.6 },
}

export default function App() {
  const [transcript, setTranscript] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function analyse() {
    setError('')
    setResult('')
    if (!transcript.trim()) {
      setError('Paste a transcript or notes to analyse.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/.netlify/functions/analyse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
      setResult(data.analysis || '')
    } catch (e) {
      setError(e.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>ConcallIQ</h1>
          <p style={styles.subtitle}>AI-powered earnings call analyser for investors</p>
        </header>

        <section style={styles.card}>
          <label style={styles.label} htmlFor="transcript">Earnings call transcript</label>
          <textarea
            id="transcript"
            style={styles.textarea}
            placeholder="Paste the earnings call transcript here..."
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
          />
          <button
            style={{ ...styles.button, ...(loading ? styles.buttonDisabled : null) }}
            onClick={analyse}
            disabled={loading}
          >
            {loading ? 'Analysing…' : 'Analyse'}
          </button>
          {error && <div style={styles.error}>{error}</div>}
        </section>

        {result && (
          <section style={styles.card}>
            <h2 style={{ marginTop: 0 }}>Analysis</h2>
            <div style={styles.output}>{result}</div>
          </section>
        )}
      </div>
    </div>
  )
}
