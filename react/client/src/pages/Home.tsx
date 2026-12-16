import Hero from '../components/home/Hero'
import Experience from '../components/home/Experience'
import MenusPreview from '../components/home/MenusPreview'
import Events from '../components/home/Events'
import Brigade from '../components/home/Brigade'
import ReserveCTA from '../components/home/ReserveCTA'
import ChristmasSection from '../components/christmas/ChristmasSection'
import { christmas } from '../datas/christmas'

// Page d'accueil.
export default function Home() {
  return (
    <>
      <Hero />
      {christmas.enabled && <ChristmasSection />}
      <Experience />
      <MenusPreview />
      <Events />
      <Brigade />
      <ReserveCTA />
    </>
  )
}
