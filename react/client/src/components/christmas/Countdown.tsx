import { useEffect, useState } from 'react'
import { useTranslation } from '../../i18n/useTranslation'

const pad = (n: number) => String(n).padStart(2, '0')

// Compte à rebours jusqu'à une date. Calculé seulement dans le navigateur (le HTML pré-rendu affiche « -- »),
// et masqué une fois la date passée.
export default function Countdown({ to, label }: { to: string; label: string }) {
  const { t } = useTranslation()
  const [left, setLeft] = useState<number | null>(null)
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(to).getTime() - Date.now()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [to])
  if (left === 0) return null
  const s = left === null ? null : Math.floor(left / 1000)
  const parts: [string, number | null][] = [
    [t('jours'), s === null ? null : Math.floor(s / 86400)],
    [t('heures'), s === null ? null : Math.floor(s / 3600) % 24],
    [t('min'), s === null ? null : Math.floor(s / 60) % 60],
    [t('sec'), s === null ? null : s % 60],
  ]
  return (
    <div className="flex flex-col gap-2.5">
      <p className="m-0 text-xs uppercase tracking-[0.18em] text-miyu-muted">{t(label)}</p>
      <div className="flex gap-2" role="timer" aria-live="off">
        {parts.map(([unit, n]) => (
          <div key={unit} className="flex min-w-[58px] flex-col items-center rounded-xl border border-gold-30 bg-[rgba(239,198,136,0.06)] px-2 py-2">
            <span className="font-serif text-[28px] font-medium leading-none tabular-nums text-miyu-cream">{n === null ? '--' : pad(n)}</span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-miyu-muted">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
