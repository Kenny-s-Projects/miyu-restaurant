import ContactHero from '../components/contact/ContactHero'
import QuickBooking from '../components/contact/QuickBooking'
import ContactForm from '../components/contact/ContactForm'
import ContactInfo from '../components/contact/ContactInfo'

// Page Contact : en-tête, réservation rapide, formulaire et coordonnées.
export default function Contact() {
  return (
    <>
      <ContactHero />
      <QuickBooking />
      <section className="px-6 pb-[100px] pt-[72px]">
        <div className="mx-auto flex max-w-[1180px] flex-wrap gap-14">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </>
  )
}
