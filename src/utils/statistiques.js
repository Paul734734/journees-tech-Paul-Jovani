export const nombreActivites = (activites) => activites.length

export const totalPlaces = (activites) =>
  activites.reduce((somme, { places }) => somme + places, 0)

export const totalInscrits = (activites) =>
  activites.reduce((somme, { inscrits }) => somme + inscrits, 0)

export const placesRestantes = (activites) =>
  totalPlaces(activites) - totalInscrits(activites)

export const activitesCompletes = (activites) =>
  activites.filter(({ places, inscrits }) => inscrits >= places)

export const tauxRemplissage = (activites) =>
  Math.round((totalInscrits(activites) / totalPlaces(activites)) * 100)

export const activiteALaUne = (activites) =>
  activites.reduce((meilleure, courante) =>
    courante.inscrits > meilleure.inscrits ? courante : meilleure
  )

export const joursRestants = (dateOuverture) => {
  const aujourdhui = new Date()
  aujourdhui.setHours(0, 0, 0, 0)
  return Math.max(0, Math.round((dateOuverture - aujourdhui) / 86400000))
}
