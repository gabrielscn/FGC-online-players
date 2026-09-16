import { useEffect, useRef, useState } from 'react'
import './App.css'

const STEAM_APP_ID = 1778820 // TEKKEN 8
const STEAM_ENDPOINT = `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${STEAM_APP_ID}&format=json`
// Steam's API sends no CORS headers, so the request is relayed through a CORS proxy.
const PROXIES = [
  (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url) => `https://corsproxy.io/?url=${encodeURIComponent(url)}`,
]
const FETCH_TIMEOUT_MS = 10 * 1000
const REFRESH_MS = 60 * 60 * 1000 // 1 hour

async function fetchWithTimeout(url, timeoutMs){
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, { signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

async function fetchPlayerCount(){
  let lastError = null
  for (const buildProxyUrl of PROXIES){
    try {
      const res = await fetchWithTimeout(buildProxyUrl(STEAM_ENDPOINT), FETCH_TIMEOUT_MS)
      if(!res.ok) throw new Error(`bad response (${res.status})`)
      const data = await res.json()
      const players = data?.response?.player_count
      if (typeof players !== 'number') throw new Error('Missing player_count')
      return players
    } catch (err) {
      lastError = err
    }
  }
  throw lastError ?? new Error('All proxies failed')
}

function formatCount(n) {
  return new Intl.NumberFormat('pt-BR').format(n)
}

function formatClock(date) {
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

export default function App() {
  const [count, setCount] = useState(null)
  const [status, setStatus] = useState('loading') // loading | ok | error
  const [updatedAt, setUpdatedAt] = useState(null)
  const [nextAt, setNextAt] = useState(null)
  const intervalRef = useRef(null)

  const fetchCount = async () => {
    try {
      const res = await fetch(PROXIED_URL)
      if (!res.ok) throw new Error('bad response')
      const data = await res.json()
      const players = data?.response?.player_count
      if (typeof players !== 'number') throw new Error('missing player_count')
      setCount(players)
      setStatus('ok')
      const now = new Date()
      setUpdatedAt(now)
      setNextAt(new Date(now.getTime() + REFRESH_MS))
    } catch (err) {
      setStatus('error')
    }
  }

  useEffect(() => {
    fetchCount()
    intervalRef.current = setInterval(fetchCount, REFRESH_MS)
    return () => clearInterval(intervalRef.current)
  }, [])

  return (
    <div className="page">
      <div className="stripe" aria-hidden="true" />

      <main className="hero">
        <p className="kicker">Jogadores simultâneos agora</p>

        <div className="count-block">
          {status === 'loading' && <span className="count count--loading">— —</span>}
          {status === 'error' && <span className="count count--error">indisponível</span>}
          {status === 'ok' && (
            <span className="count" key={count}>
              {formatCount(count)}
            </span>
          )}
        </div>

        <h1 className="title">TEKKEN 8</h1>

        <div className="meta">
          {status === 'ok' && updatedAt && (
            <p className="meta-line">
              Atualizado às {formatClock(updatedAt)} · próxima atualização às {formatClock(nextAt)}
            </p>
          )}
          {status === 'error' && (
            <p className="meta-line meta-line--error">
              Não foi possível buscar o número agora. Tentando de novo na próxima hora.
            </p>
          )}
          {status === 'loading' && <p className="meta-line">Buscando dados da Steam…</p>}
        </div>

        <button className="refresh" onClick={fetchCount} disabled={status === 'loading'}>
          Atualizar agora
        </button>
      </main>

      <footer className="footer">
        <span>Fonte: Steam Web API</span>
        <span className="dot">·</span>
        <span>Atualiza automaticamente a cada hora</span>
      </footer>
    </div>
  )
}
