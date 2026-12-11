function occuperEmplacement(emplacement, prestataire) {
  emplacement.prestataireId = prestataire.id
  emplacement.nomPrestataire = prestataire.nom
  emplacement.statut = 'pris'
}

export function placerStands(plan, prestataires, affectations) {
  const emplacements = []
  const nonPlaces = []
  const placementAutomatique = []

  for (const emplacement of plan) {
    emplacements.push({
      ...emplacement,
      prestataireId: null,
      nomPrestataire: '',
      statut: 'libre',
    })
  }

  for (const prestataire of prestataires) {
    if (prestataire.id === null || prestataire.id === undefined) {
      nonPlaces.push({ prestataire: prestataire, motif: 'Identifiant du stand manquant.' })
      continue
    }
    let numeroEmplacement = prestataire.emplacementId
    if (!numeroEmplacement) {
      const affectation = affectations.find(item => String(item.prestataireId) === String(prestataire.id))
      if (affectation) {
        numeroEmplacement = affectation.emplacementId
      }
    }

    if (!numeroEmplacement) {
      placementAutomatique.push(prestataire)
      continue
    }

    const emplacement = emplacements.find(item => item.id === numeroEmplacement)
    if (!emplacement) {
      nonPlaces.push({ prestataire: prestataire, motif: 'Emplacement introuvable.' })
    } else if (emplacement.type !== prestataire.type) {
      nonPlaces.push({ prestataire: prestataire, motif: 'Type incompatible avec cet emplacement.' })
    } else if (emplacement.prestataireId !== null) {
      nonPlaces.push({ prestataire: prestataire, motif: 'Emplacement déjà occupé.' })
    } else {
      occuperEmplacement(emplacement, prestataire)
    }
  }

  for (const prestataire of placementAutomatique) {
    const emplacement = emplacements.find(item => item.type === prestataire.type && item.prestataireId === null)
    if (emplacement) {
      occuperEmplacement(emplacement, prestataire)
    } else {
      nonPlaces.push({ prestataire: prestataire, motif: 'Aucun emplacement libre pour ce type de stand.' })
    }
  }

  return { emplacements: emplacements, nonPlaces: nonPlaces }
}
