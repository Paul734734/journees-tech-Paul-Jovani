import activites from '../data/activites.js'
import {
  nombreActivites,
  totalPlaces,
  placesRestantes,
  activitesCompletes,
  tauxRemplissage
} from '../utils/statistiques.js'

export default function ChiffresCles() {
  const chiffres = [
    { valeur: nombreActivites(activites), libelle: 'activités' },
    { valeur: totalPlaces(activites), libelle: 'places' },
    { valeur: placesRestantes(activites), libelle: 'places restantes' },
    { valeur: activitesCompletes(activites).length, libelle: 'activités complètes' },
    { valeur: `${tauxRemplissage(activites)} %`, libelle: 'de remplissage' }
  ]

  return (
    <section id="chiffres-cles">
      <h2>Chiffres clés</h2>
      <ul className="chiffres">
        {chiffres.map(({ valeur, libelle }) => (
          <li key={libelle}>
            <strong>{valeur}</strong>
            <span>{libelle}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
