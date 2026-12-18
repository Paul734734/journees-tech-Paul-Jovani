import Header from './components/Header.jsx'
import Accueil from './components/Accueil.jsx'
import ChiffresCles from './components/ChiffresCles.jsx'
import Programme from './components/Programme.jsx'
import ActiviteALaUne from './components/ActiviteALaUne.jsx'
import Inscription from './components/Inscription.jsx'
import InfosPratiques from './components/InfosPratiques.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Accueil />
        <ChiffresCles />
        <Programme />
        <ActiviteALaUne />
        <Inscription />
        <InfosPratiques />
      </main>
      <Footer />
    </>
  )
}
