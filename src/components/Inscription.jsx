import activites from '../data/activites.js'

export default function Inscription() {
  return (
    <section id="inscription">
      <h2>Inscription</h2>
      <form className="formulaire" onSubmit={(evenement) => evenement.preventDefault()}>
        <label htmlFor="nom">Nom complet</label>
        <input id="nom" name="nom" type="text" required />

        <label htmlFor="email">Adresse e-mail</label>
        <input id="email" name="email" type="email" required />

        <label htmlFor="activite">Activité</label>
        <select id="activite" name="activite">
          {activites.map(({ id, titre }) => (
            <option key={id} value={id}>{titre}</option>
          ))}
        </select>

        <button type="submit">S’inscrire</button>
      </form>
    </section>
  )
}
