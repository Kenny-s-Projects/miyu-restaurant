import { Route, Routes } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import Seo from './components/layout/Seo'
import ChristmasBanner from './components/christmas/ChristmasBanner'
import Snowfall from './components/christmas/Snowfall'
import { christmas } from './datas/christmas'
import { ReservationProvider } from './components/reservation/ReservationContext'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Contact from './pages/Contact'
import Lounge from './pages/Lounge'
import Order from './pages/Order'
import { OrderProvider } from './components/order/OrderContext'
import CartDrawer from './components/order/CartDrawer'

const PAGES = [
  { path: '/', element: <Home /> },
  { path: '/menu', element: <Menu /> },
  { path: '/contact', element: <Contact /> },
  { path: '/commander', element: <Order /> },
  { path: '/lounge', element: <Lounge /> }, // masquée : aucun lien n'y mène
]

// Routes FR (/, /menu…) et EN (/en/, /en/menu…). Motion en version allégée (LazyMotion) ;
// reducedMotion="user" coupe les animations si le visiteur le demande à son système.
export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <ReservationProvider>
        <OrderProvider>
          <ScrollToTop />
          <Seo />
          <div className="w-full overflow-hidden">
            {christmas.enabled && <ChristmasBanner />}
            <Header />
            <main>
              <Routes>
                {PAGES.map((p) => (
                  <Route key={p.path} path={p.path} element={p.element} />
                ))}
                {PAGES.map((p) => (
                  <Route key={'en' + p.path} path={p.path === '/' ? '/en' : '/en' + p.path} element={p.element} />
                ))}
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
          {christmas.enabled && <Snowfall />}
          <CartDrawer />
        </OrderProvider>
        </ReservationProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
