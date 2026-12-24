import { useEffect, useState } from 'react'
import './App.css'

type HealthTest = { status: string }

function App() {
  const [health, setHealth] = useState<HealthTest | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/test')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<HealthTest>
      })
      .then(setHealth)
      .catch((e: Error) => setError(e.message))
  }, [])

  return (
    <main>
      <h1>FootInTheDoor</h1>
      <p>
        Backend status:{' '}
        {error ? `unreachable (${error})` : health ? health.status : 'checking...'}
      </p>
    </main>
  )
}

export default App