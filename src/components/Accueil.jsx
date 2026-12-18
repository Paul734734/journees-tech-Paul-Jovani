import { joursRestants } from '../utils/statistiques.js'

const dateOuverture = new Date(2027, 2, 18)

export default function Accueil() {
  const jours = joursRestants(dateOuverture)

  return (
    <section id="accueil" className="accueil">
      <h1>Journées Tech ISTILE</h1>
      <p>Deux jours pour apprendre, échanger et entreprendre.</p>
      <p>18 et 19 mars 2027, Campus ISTILE</p>
      <p>{`${jours} jour(s) avant l'ouverture`}</p>
    </section>
  )
}
