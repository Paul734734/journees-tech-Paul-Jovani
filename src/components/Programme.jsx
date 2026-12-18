import activites from '../data/activites.js'

const creneaux = ['08 h 30', '10 h 30', '14 h 00']

const libelle = (jour, creneau) => {
  const { titre, salle } = activites.find(
    (activite) => activite.jour === jour && activite.creneau === creneau
  )
  return `${titre} (${salle})`
}

export default function Programme() {
  return (
    <section id="programme">
      <h2>Programme</h2>
      <div className="tableau">
        <table>
          <thead>
            <tr>
              <th scope="col">Créneau</th>
              <th scope="col">Jour 1 : 18 mars</th>
              <th scope="col">Jour 2 : 19 mars</th>
            </tr>
          </thead>
          <tbody>
            {creneaux.map((creneau) => (
              <tr key={creneau}>
                <th scope="row">{creneau}</th>
                <td>{libelle(1, creneau)}</td>
                <td>{libelle(2, creneau)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
