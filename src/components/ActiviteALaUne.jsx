import activites from '../data/activites.js'
import { activiteALaUne } from '../utils/statistiques.js'

export default function ActiviteALaUne() {
  const { titre, type, jour, creneau, salle, places, inscrits } = activiteALaUne(activites)
  const complet = inscrits >= places

  return (
    <section id="activite-a-la-une" className="une">
      <h2>Activité à la une</h2>
      <h3>{titre}</h3>
      <p>{`${type}, jour ${jour} à ${creneau}, ${salle}`}</p>
      <p>{`${inscrits} inscrits sur ${places} places`}</p>
      <p className={complet ? 'statut complet' : 'statut disponible'}>
        {complet ? 'Complet' : 'Places disponibles'}
      </p>
    </section>
  )
}
