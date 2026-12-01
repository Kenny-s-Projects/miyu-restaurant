import HeroSection from '../components/menu/HeroSection'
import TitleMenu from '../components/menu/TitleMenu'
import CardMenu from '../components/menu/CardMenu'
import CTAMenu from '../components/menu/CTAMenu'
import CollectionProduct from '../components/menu/CollectionProduct'

// Page la carte : assemble ses composants (étape 7).
export default function Menu() {
  return (
    <>
      <HeroSection />
      <TitleMenu />
      <CardMenu />
      <CTAMenu />
      <CollectionProduct />
    </>
  )
}
