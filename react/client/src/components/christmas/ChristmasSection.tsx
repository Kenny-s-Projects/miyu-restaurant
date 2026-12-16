import { useState, type FormEvent } from 'react'
import { brunch, christmas, noelDay, noelDinner } from '../../datas/christmas'
import { contact } from '../../datas/contact'
import { useTranslation } from '../../i18n/useTranslation'
import { useReservation } from '../reservation/ReservationContext'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import Countdown from './Countdown'
import Garland from './Garland'

const field =
  'box-border min-h-12 w-full rounded-xl border border-gold-30 bg-[rgba(1,31,36,0.6)] px-3.5 font-sans text-[15px] text-miyu-cream placeholder:text-miyu-muted focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-miyu-gold'
const card = 'flex flex-col overflow-hidden rounded-[22px] border bg-miyu-dark'

function TreeIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 2.5l1.2 2.3 2.5.3-1.8 1.7.5 2.5L12 8.1 9.6 9.3l.5-2.5-1.8-1.7 2.5-.3z" fill="currentColor" stroke="none" />
      <path d="M12 9.5l-4 5h2.2L6.5 19h11l-3.7-4.5H16z" />
      <path d="M12 19v2.5" />
    </svg>
  )
}

function GlassIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M8 2.5h8l-.6 6.2a3.4 3.4 0 0 1-6.8 0z" />
      <path d="M12 12.2V20M8.5 21h7" />
    </svg>
  )
}

/** Brunch du 27 : nom + nombre de personnes → message WhatsApp pré-rempli au gérant. */
function BrunchWaitlist() {
  const { t, lang } = useTranslation()
  const [nom, setNom] = useState('')
  const [personnes, setPersonnes] = useState('2')
  const [error, setError] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (nom.trim().length < 2) return setError(t('Merci d’indiquer votre nom.'))
    setError('')
    const text = [
      "Liste d'attente : Christmas & New Year Brunch du 27/12 à 18h00 (site web)",
      'Nom : ' + nom.trim(),
      'Personnes : ' + personnes,
      'Langue du client : ' + (lang === 'en' ? 'anglais' : 'français'),
    ].join('\n')
    window.open(`https://wa.me/${contact.whatsappManager}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }
  return (
    <form noValidate onSubmit={submit} className="mt-auto flex flex-col gap-3 border-t border-gold-16 pt-5">
      <div className="grid grid-cols-[1fr_96px] gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="brunch-nom" className="text-[11px] uppercase tracking-[0.16em] text-miyu-muted">{t('Votre nom')}</label>
          <input id="brunch-nom" value={nom} onChange={(e) => setNom(e.target.value)} placeholder={t('Nom complet')} autoComplete="name" className={field} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="brunch-pers" className="text-[11px] uppercase tracking-[0.16em] text-miyu-muted">{t('Personnes')}</label>
          <select id="brunch-pers" value={personnes} onChange={(e) => setPersonnes(e.target.value)} className={field}>
            {['1', '2', '3', '4', '5', '6', '8', '10+'].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>
      {error && <p role="alert" className="m-0 text-sm text-[#f0a6a0]">{error}</p>}
      <button type="submit" className="min-h-[50px] cursor-pointer rounded-full border border-gold-55 bg-transparent px-6 text-[13px] uppercase tracking-[0.14em] text-miyu-gold transition hover:bg-[rgba(239,198,136,0.08)]">
        {t(brunch.cta)}
      </button>
    </form>
  )
}

// « Noël chez MIYU » (accueil) : dîner des 25 & 26 avec compte à rebours, brunch du 27 en liste d'attente,
// et programme de la journée du 25.
export default function ChristmasSection() {
  const { t } = useTranslation()
  const { open } = useReservation()
  const book = () => open({ date: noelDinner.date })
  return (
    <section id="noel" className="bg-arches px-6 py-[90px]">
      <div className="mx-auto flex max-w-site flex-col gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <Garland />
          <p className="text-gold m-0 font-script text-5xl leading-none">{t('Joyeux Noël')}</p>
          <Reveal as="h2" className="m-0 flex items-center gap-3 font-serif text-[clamp(34px,4vw,54px)] font-medium leading-[1.05] text-miyu-cream">
            <TreeIcon className="hidden shrink-0 text-miyu-gold sm:block" />
            {t('Noël chez MIYU · Décembre 2026')}
            <TreeIcon className="hidden shrink-0 text-miyu-gold sm:block" />
          </Reveal>
          <p className="m-0 max-w-[560px] text-base leading-relaxed text-miyu-muted">
            {t('Deux rendez-vous pour célébrer les fêtes.')} {t(christmas.bookBefore)}.
          </p>
          <Garland count={9} />
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.45fr_1fr]">
          {/* Dîner de Noël */}
          <Reveal className={`${card} border-gold-55 shadow-lift`}>
            <div className="flex flex-wrap items-center gap-3 px-6 pb-3 pt-5">
              <span className="rounded-md bg-miyu-gold px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-miyu-green">{t(noelDinner.kicker)}</span>
              <span className="noel-pulse text-xs font-semibold uppercase tracking-[0.14em] text-miyu-gold">★ {t(noelDinner.badge)}</span>
            </div>
            <div className="grid flex-1 md:grid-cols-[1fr_1.05fr]">
              <img src={noelDinner.image} alt={t(noelDinner.alt)} className="block h-64 w-full object-cover md:h-full" loading="lazy" />
              <div className="flex flex-col gap-4 p-6">
                <h3 className="m-0 font-serif text-[30px] font-medium leading-[1.1] text-miyu-cream">{t(noelDinner.title)}</h3>
                <p className="text-gold m-0 text-xl font-semibold tracking-[0.04em]">{t(noelDinner.price)}</p>
                <p className="m-0 text-[15px] leading-relaxed text-miyu-soft">{t(noelDinner.description)}</p>
                <Countdown to={christmas.countdownTo} label="Noël chez MIYU dans" />
                <Button onClick={book} className="noel-pulse mt-auto self-start whitespace-nowrap !px-6 !tracking-[0.08em] md:!px-[30px] md:!tracking-[0.14em]">{t(noelDinner.cta)}</Button>
              </div>
            </div>
          </Reveal>

          {/* Brunch du 27 */}
          <Reveal delay={0.12} className={`${card} gap-4 border-gold-25 p-6`}>
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-30 text-miyu-gold">
              <GlassIcon />
            </span>
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-miyu-gold">{t(brunch.kicker)}</p>
            <h3 className="m-0 font-serif text-[28px] font-medium leading-[1.1] text-miyu-cream">{t(brunch.title)}</h3>
            <p className="m-0 text-[15px] leading-relaxed text-miyu-soft">{t(brunch.description)}</p>
            <BrunchWaitlist />
          </Reveal>
        </div>

        {/* Journée du 25 */}
        <Reveal className="rounded-[22px] border border-gold-30 bg-[rgba(239,198,136,0.05)] p-6 md:p-9">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-2">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-miyu-gold">{t(noelDay.kicker)}</p>
              <h3 className="m-0 font-serif text-[clamp(28px,3vw,40px)] font-medium leading-[1.1] text-miyu-cream">{t(noelDay.title)}</h3>
            </div>
            <Button variant="outline" onClick={book}>{t(noelDay.cta)}</Button>
          </div>
          <ol className="m-0 mt-7 grid list-none gap-4 p-0 md:grid-cols-2">
            {noelDay.steps.map((s) => (
              <li key={s.when} className="flex gap-5 rounded-2xl border border-gold-16 bg-miyu-dark p-5">
                <span className="text-gold shrink-0 font-serif text-[40px] font-medium leading-none">{t(s.when)}</span>
                <div className="flex flex-col gap-1.5">
                  <p className="m-0 font-serif text-[22px] font-medium text-miyu-cream">{t(s.title)}</p>
                  <p className="m-0 text-[15px] leading-relaxed text-miyu-soft">{t(s.description)}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
