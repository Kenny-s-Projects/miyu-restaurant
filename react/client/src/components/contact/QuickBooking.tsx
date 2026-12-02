import { useState } from 'react'
import { AREAS, QUICK_GUESTS, QUICK_HOURS } from '../../datas/booking'
import { useTranslation } from '../../i18n/useTranslation'
import { useReservation } from '../reservation/ReservationContext'
import Reveal from '../ui/Reveal'

const label = 'text-xs font-semibold uppercase tracking-[0.16em] text-[#3e5a5d] md:text-[11px]'
const field = 'min-h-12 rounded-xl border border-[#c8b893] bg-[#fffaf0] px-3.5 text-[15px] text-miyu-green'

// Barre « Réserver une table » de la page Contact : ouvre la fenêtre de réservation pré-remplie.
export default function QuickBooking() {
  const { t } = useTranslation()
  const { open } = useReservation()
  const [draft, setDraft] = useState({ nom: '', tel: '', date: '', heure: '20:00', personnes: '2', espace: AREAS[0] })
  const set = (k: keyof typeof draft) => (e: { target: { value: string } }) => setDraft({ ...draft, [k]: e.target.value })
  const Field = ({ id, text, grow, children }: { id: string; text: string; grow: string; children: React.ReactNode }) => (
    <div className={`flex min-w-0 flex-col gap-1.5 ${grow}`}>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      {children}
    </div>
  )

  return (
    <Reveal onMount delay={0.65} as="section" className="px-6">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-end gap-x-[22px] gap-y-[18px] rounded-[22px] bg-miyu-cream px-[22px] py-7 text-miyu-green shadow-[0_24px_50px_rgba(0,0,0,0.3)] md:px-8">
        <div className="min-w-0 flex-[1_1_200px]">
          <h2 className="m-0 font-serif text-[30px] font-semibold leading-[1.05]">{t('Réserver une table')}</h2>
          <p className="m-0 mt-1.5 text-sm text-[#3e5a5d] md:text-[13px]">{t('Confirmation par e-mail et WhatsApp')}</p>
        </div>
        {Field({
          id: 'c-nom',
          text: t('Nom'),
          grow: 'flex-[1_1_180px]',
          children: <input id="c-nom" autoComplete="name" placeholder={t('Votre nom')} value={draft.nom} onChange={set('nom')} className={field} />,
        })}
        {Field({
          id: 'c-tel',
          text: t('Téléphone (WhatsApp)'),
          grow: 'flex-[1_1_180px]',
          children: <input id="c-tel" type="tel" autoComplete="tel" placeholder="+242 …" value={draft.tel} onChange={set('tel')} className={field} />,
        })}
        {Field({
          id: 'c-date',
          text: t('Date'),
          grow: 'flex-[1_1_150px]',
          children: <input id="c-date" type="date" value={draft.date} onChange={set('date')} className={field} />,
        })}
        {Field({
          id: 'c-heure',
          text: t('Heure'),
          grow: 'flex-[1_1_120px]',
          children: (
            <select id="c-heure" value={draft.heure} onChange={set('heure')} className={field}>
              {QUICK_HOURS.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          ),
        })}
        {Field({
          id: 'c-pers',
          text: t('Personnes'),
          grow: 'flex-[1_1_120px]',
          children: (
            <select id="c-pers" value={draft.personnes} onChange={set('personnes')} className={field}>
              {QUICK_GUESTS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          ),
        })}
        {Field({
          id: 'c-espace',
          text: t('Espace'),
          grow: 'flex-[1_1_150px]',
          children: (
            <select id="c-espace" value={draft.espace} onChange={set('espace')} className={field}>
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {t(a)}
                </option>
              ))}
            </select>
          ),
        })}
        <button
          type="button"
          onClick={() => open({ ...draft, personnes: draft.personnes === '8+' ? '8' : draft.personnes })}
          className="min-h-12 flex-[1_1_170px] cursor-pointer rounded-xl border-0 bg-miyu-green font-sans text-sm font-semibold uppercase tracking-[0.14em] text-miyu-gold"
        >
          {t('Réserver')}
        </button>
      </div>
    </Reveal>
  )
}
