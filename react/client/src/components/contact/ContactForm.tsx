import { useState, type FormEvent } from 'react'
import { contact } from '../../datas/contact'
import { useTranslation } from '../../i18n/useTranslation'
import Reveal from '../ui/Reveal'

const SUBJECTS = ['Renseignement', 'Événement privé', 'Privatisation', 'Autre']
const label = 'text-xs font-semibold uppercase tracking-[0.16em] text-miyu-muted md:text-[11px]'
const field = 'min-h-12 rounded-xl border border-[rgba(239,198,136,0.35)] bg-miyu-dark px-3.5 font-sans text-[15px] text-miyu-cream'

// Formulaire de contact. Il ouvre la messagerie du visiteur avec un e-mail déjà rédigé pour MIYU
// (sur le site actuel, ce formulaire n'envoie rien).
export default function ContactForm() {
  const { t } = useTranslation()
  const [f, setF] = useState({ nom: '', tel: '', mail: '', sujet: SUBJECTS[0], msg: '' })
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const body = [f.msg, '', `${f.nom}`, f.tel, f.mail].filter((l, i) => i < 2 || l).join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`${f.sujet} — ${f.nom || 'site MIYU'}`)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="flex min-w-0 flex-[1.6_1_460px] flex-col gap-6">
      <Reveal as="h2" className="m-0 font-serif text-[40px] font-medium leading-[1.1] text-miyu-cream">
        {t('Formulaire de contact')}
      </Reveal>
      <form onSubmit={submit} className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px]">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="f-nom" className={label}>{t('Nom complet')}</label>
          <input id="f-nom" autoComplete="name" required value={f.nom} onChange={set('nom')} className={field} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="f-tel" className={label}>{t('Téléphone')}</label>
          <input id="f-tel" type="tel" autoComplete="tel" value={f.tel} onChange={set('tel')} className={field} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="f-mail" className={label}>{t('E-mail')}</label>
          <input id="f-mail" type="email" autoComplete="email" value={f.mail} onChange={set('mail')} className={field} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="f-sujet" className={label}>{t('Sujet')}</label>
          <select id="f-sujet" value={f.sujet} onChange={set('sujet')} className={field}>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{t(s)}</option>
            ))}
          </select>
        </div>
        <div className="col-span-full flex flex-col gap-1.5">
          <label htmlFor="f-msg" className={label}>{t('Message')}</label>
          <textarea id="f-msg" rows={6} required value={f.msg} onChange={set('msg')} className={`${field} resize-y py-3.5 leading-normal`} />
        </div>
        <div className="col-span-full">
          <button type="submit" className="btn-gold min-h-[52px] cursor-pointer rounded-full border-0 px-9 font-sans text-sm font-semibold uppercase tracking-[0.14em]">
            {t('Envoyer le message')}
          </button>
        </div>
      </form>
    </div>
  )
}
