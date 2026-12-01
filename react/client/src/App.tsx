import { Route, Routes } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Contact from './pages/Contact'
import Lounge from './pages/Lounge'

// Routes FR et EN (/en/...). La page Lounge existe mais n'est liée nulle part (masquée).
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          {['', '/en'].map((prefix) => [
            <Route key={prefix + '/'} path={prefix + '/'} element={<Home />} />,
            <Route key={prefix + '/menu'} path={prefix + '/menu'} element={<Menu />} />,
            <Route key={prefix + '/contact'} path={prefix + '/contact'} element={<Contact />} />,
            <Route key={prefix + '/lounge'} path={prefix + '/lounge'} element={<Lounge />} />,
          ])}
        </Routes>
      </main>
      <Footer />
    </>
  )
}
