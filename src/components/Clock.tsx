import { useEffect, useState } from 'react'

const fmt = (tz: string) =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz, hour12: false }).format(new Date())

export function Clock({ tz, label }: { tz: string; label: string }) {
  const [now, setNow] = useState(() => fmt(tz))
  useEffect(() => {
    const id = window.setInterval(() => setNow(fmt(tz)), 15_000)
    return () => window.clearInterval(id)
  }, [tz])
  return (
    <span className="mono">
      {label} <time>{now}</time> IST
    </span>
  )
}
