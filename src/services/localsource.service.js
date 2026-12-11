import {
  stands,
  boutiques,
  restaurants,
  artistes,
  evenements,
  articles,
  typesArticles,
  reservationsArticles,
} from '@/datasource/data.js'

function creerStand(nom, type, desc) {
  const id = trouverDernierID(stands)
  const nouveauStand = {
    id: id,
    nom: nom,
    type: type,
    desc: desc
  }
  stands.push(nouveauStand)
  return { error: 0, data: nouveauStand }
}

function creerBoutique(idstand, nbArticles) {
  const id = trouverDernierID(boutiques)
  const nouvelleBoutique = {
    idstand: idstand,
    id: id,
    nbArticles: Number(nbArticles)
  }
  boutiques.push(nouvelleBoutique)
  return { error: 0, data: nouvelleBoutique }
}

function creerRestaurant(idstand, nbProduits, allergenes) {
  const id = trouverDernierID(restaurants)
  const nouveauRestaurant = {
    idstand: idstand,
    id: id,
    nbProduits: Number(nbProduits),
    allergenes: allergenes
  }
  restaurants.push(nouveauRestaurant)
  return { error: 0, data: nouveauRestaurant }
}

function creerArtiste(idstand, specialite, activites) {
  const id = trouverDernierID(artistes)
  const nouvelArtiste = {
    idstand: idstand,
    id: id,
    specialite: specialite,
    activites: activites
  }
  artistes.push(nouvelArtiste)
  return { error: 0, data: nouvelArtiste }
}

function creerEvenement(idstand, categorie, emploiDuTemps) {
  const id = trouverDernierID(evenements)
  const nouvelEvenement = {
    idstand: idstand,
    id: id,
    categorie: categorie,
    emploiDuTemps: emploiDuTemps
  }
  evenements.push(nouvelEvenement)
  return { error: 0, data: nouvelEvenement }
}

function supprimerStand(id) {
  const idNum = Number(id)
  const indexStand = stands.findIndex(stand => stand.id === idNum)

  if (indexStand === -1) {
    return { error: 1, data: "Stand introuvable" }
  }

  stands.splice(indexStand, 1)

  const indexBoutique = boutiques.findIndex(boutique => boutique.idstand === idNum)
  if (indexBoutique !== -1) {
    boutiques.splice(indexBoutique, 1)
  }

  const indexRestaurant = restaurants.findIndex(restaurant => restaurant.idstand === idNum)
  if (indexRestaurant !== -1) {
    restaurants.splice(indexRestaurant, 1)
  }

  const indexArtiste = artistes.findIndex(artiste => artiste.idstand === idNum)
  if (indexArtiste !== -1) {
    artistes.splice(indexArtiste, 1)
  }

  const indexEvenement = evenements.findIndex(evenement => evenement.idstand === idNum)
  if (indexEvenement !== -1) {
    evenements.splice(indexEvenement, 1)
  }

  return { error: 0, data: idNum }
}

function trouverDernierID(objets) {
  let dernierID = 0
  for (const objet of objets) {
    if (objet.id >= dernierID) {
      dernierID = objet.id
    }
  }
  return dernierID + 1
}

function getAllStands() {
  return { error: 0, data: stands }
}

function getStandById(id) {
  const idNum = Number(id)
  const stand = stands.find(s => s.id === idNum)

  if (!stand) {
    return { error: 1, data: "Stand introuvable" }
  }

  let details = null
  if (stand.type === 'boutique') {
    details = boutiques.find(b => b.idstand === idNum) || null
  } else if (stand.type === 'restauration') {
    details = restaurants.find(r => r.idstand === idNum) || null
  } else if (stand.type === 'artiste') {
    details = artistes.find(a => a.idstand === idNum) || null
  } else if (stand.type === 'evenement') {
    details = evenements.find(e => e.idstand === idNum) || null
  }

  return { error: 0, data: { stand, details } }
}

function modifierStand(id, nom, desc) {
  const idNum = Number(id)
  const stand = stands.find(s => s.id === idNum)
  if (!stand) {
    return { error: 1, data: "Stand introuvable" }
  }
  stand.nom = nom
  stand.desc = desc
  return { error: 0, data: stand }
}

function modifierBoutique(idstand, nbArticles) {
  const idNum = Number(idstand)
  const boutique = boutiques.find(b => b.idstand === idNum)
  if (!boutique) {
    return { error: 1, data: "Boutique introuvable" }
  }
  boutique.nbArticles = Number(nbArticles)
  return { error: 0, data: boutique }
}

function modifierRestaurant(idstand, nbProduits, allergenes) {
  const idNum = Number(idstand)
  const restaurant = restaurants.find(r => r.idstand === idNum)
  if (!restaurant) {
    return { error: 1, data: "Restaurant introuvable" }
  }
  restaurant.nbProduits = Number(nbProduits)
  restaurant.allergenes = allergenes
  return { error: 0, data: restaurant }
}

function modifierArtiste(idstand, specialite, activites) {
  const idNum = Number(idstand)
  const artiste = artistes.find(a => a.idstand === idNum)
  if (!artiste) {
    return { error: 1, data: "Stand artiste introuvable" }
  }
  artiste.specialite = specialite
  artiste.activites = activites
  return { error: 0, data: artiste }
}

function modifierEvenement(idstand, categorie, emploiDuTemps) {
  const idNum = Number(idstand)
  const evenement = evenements.find(e => e.idstand === idNum)
  if (!evenement) {
    return { error: 1, data: "Stand événement introuvable" }
  }
  evenement.categorie = categorie
  evenement.emploiDuTemps = emploiDuTemps
  return { error: 0, data: evenement }
}

function getAllArticles() {
  const articlesUniques = new Map(articles.map(article => [article.id, article]));
  articles.splice(0, articles.length, ...articlesUniques.values());
  return { error: 0, data: [...articles] };
}

function getAllTypesArticles() {
  return { error: 0, data: [...typesArticles] };
}

function creerTypeArticle({ name }) {
  const nom = typeof name === 'string' ? name.trim() : ''
  if (!nom) {
    return { error: 1, status: 400, data: "Le nom du type est obligatoire." }
  }
  if (typesArticles.some(type => type.name.toLocaleLowerCase() === nom.toLocaleLowerCase())) {
    return { error: 1, status: 409, data: "Ce type d'article existe déjà." }
  }

  const type = {
    id: typesArticles.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1,
    name: nom,
  }
  typesArticles.push(type)
  return { error: 0, data: type }
}

function supprimerTypeArticle(id) {
  const idNum = Number(id)
  const index = typesArticles.findIndex(type => type.id === idNum)
  if (index === -1) {
    return { error: 1, status: 404, data: "Type d'article introuvable." }
  }
  if (articles.some(article => article.categoryId === idNum)) {
    return { error: 1, status: 409, data: "Ce type est utilisé par un article et ne peut pas être supprimé." }
  }
  typesArticles.splice(index, 1)
  return { error: 0, data: true }
}

function chercherArticle(id) {
  const article = articles.find(item => item.id === id);
  return article
    ? { error: 0, data: article }
    : { error: 1, status: 404, data: "Article introuvable." };
}

function creerArticle({
  name,
  description,
  price,
  stock,
  prestataireId,
  categoryId,
  rentable,
  reservable,
}) {
  if (!stands.some(stand => stand.id === prestataireId)) {
    return { error: 1, status: 404, data: "Prestataire introuvable." };
  }
  if (!typesArticles.some(type => type.id === Number(categoryId))) {
    return { error: 1, status: 400, data: "Veuillez choisir un type d'article valide." };
  }
  if (!rentable && !reservable) {
    return { error: 1, status: 400, data: "L'article doit être disponible à la location ou à la réservation." };
  }
  if (!Number.isFinite(Number(price)) || Number(price) < 0
    || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
    return { error: 1, status: 400, data: "Le prix et le stock doivent être des valeurs positives valides." };
  }

  const article = {
    id: articles.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1,
    name,
    description,
    price: Number(price),
    stock: Number(stock),
    prestataireId: Number(prestataireId),
    categoryId: Number(categoryId),
    rentable: Boolean(rentable),
    reservable: Boolean(reservable),
  };
  articles.push(article);
  return { error: 0, data: article };
}

function modifierArticle(id, modifications) {
  const article = articles.find(item => item.id === id);
  if (!article) {
    return { error: 1, status: 404, data: "Article introuvable." };
  }
  if (!stands.some(stand => stand.id === Number(modifications.prestataireId))) {
    return { error: 1, status: 404, data: "Prestataire introuvable." };
  }
  if (!typesArticles.some(type => type.id === Number(modifications.categoryId))) {
    return { error: 1, status: 400, data: "Veuillez choisir un type d'article valide." };
  }
  if (!modifications.rentable && !modifications.reservable) {
    return { error: 1, status: 400, data: "L'article doit être disponible à la location ou à la réservation." };
  }
  if (!Number.isFinite(Number(modifications.price)) || Number(modifications.price) < 0
    || !Number.isInteger(Number(modifications.stock)) || Number(modifications.stock) < 0) {
    return { error: 1, status: 400, data: "Le prix et le stock doivent être des valeurs positives valides." };
  }
  const demandesActives = reservationsArticles.filter(
    demande => demande.articleId === article.id && demande.status !== 'annulée',
  )
  if (demandesActives.some(demande =>
    (demande.mode === 'location' && !modifications.rentable)
    || (demande.mode === 'reservation' && !modifications.reservable),
  )) {
    return { error: 1, status: 409, data: "Un mode ne peut pas être désactivé tant qu'il possède des demandes actives." };
  }
  if (Number(modifications.stock) < quantiteMaxReserveeArticle(article.id)) {
    return { error: 1, status: 409, data: "Le stock ne peut pas être inférieur aux quantités déjà réservées." };
  }

  Object.assign(article, {
    ...modifications,
    price: Number(modifications.price),
    stock: Number(modifications.stock),
    prestataireId: Number(modifications.prestataireId),
    categoryId: Number(modifications.categoryId),
    rentable: Boolean(modifications.rentable),
    reservable: Boolean(modifications.reservable),
  });
  return { error: 0, data: article };
}

function getAllReservationsArticles() {
  return { error: 0, data: [...reservationsArticles] }
}

function obtenirDateUTC(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return null
  }
  const timestamp = Date.parse(`${date}T00:00:00.000Z`)
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === date
    ? timestamp
    : null
}

function quantiteMaxReservee(articleId, debut, fin) {
  const debutTimestamp = obtenirDateUTC(debut)
  const finTimestamp = obtenirDateUTC(fin)
  const evenements = []

  for (const demande of reservationsArticles) {
    if (demande.articleId !== articleId || demande.status === 'annulée') continue
    const demandeDebut = obtenirDateUTC(demande.startDate)
    const demandeFin = obtenirDateUTC(demande.endDate)
    if (demandeDebut > finTimestamp || demandeFin < debutTimestamp) continue

    evenements.push([Math.max(demandeDebut, debutTimestamp), demande.quantity])
    evenements.push([Math.min(demandeFin, finTimestamp) + 86400000, -demande.quantity])
  }

  evenements.sort((a, b) => a[0] - b[0])
  let quantiteCourante = 0
  let quantiteMax = 0
  for (let index = 0; index < evenements.length;) {
    const instant = evenements[index][0]
    while (index < evenements.length && evenements[index][0] === instant) {
      quantiteCourante += evenements[index][1]
      index++
    }
    quantiteMax = Math.max(quantiteMax, quantiteCourante)
  }
  return quantiteMax
}

function quantiteMaxReserveeArticle(articleId) {
  const demandesActives = reservationsArticles.filter(
    demande => demande.articleId === articleId && demande.status !== 'annulée',
  )
  if (demandesActives.length === 0) return 0

  const debut = demandesActives.reduce(
    (dateMin, demande) => demande.startDate < dateMin ? demande.startDate : dateMin,
    demandesActives[0].startDate,
  )
  const fin = demandesActives.reduce(
    (dateMax, demande) => demande.endDate > dateMax ? demande.endDate : dateMax,
    demandesActives[0].endDate,
  )
  return quantiteMaxReservee(articleId, debut, fin)
}

function creerReservationArticle({
  articleId,
  mode,
  startDate,
  endDate,
  quantity,
  customerName,
}) {
  const idArticle = Number(articleId)
  const article = articles.find(item => item.id === idArticle)
  if (!article) {
    return { error: 1, status: 404, data: "Article introuvable." }
  }
  if ((mode !== 'location' || !article.rentable) && (mode !== 'reservation' || !article.reservable)) {
    return { error: 1, status: 400, data: "Ce mode n'est pas proposé pour cet article." }
  }
  if (!obtenirDateUTC(startDate) || !obtenirDateUTC(endDate)
    || startDate > endDate || !Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
    return { error: 1, status: 400, data: "Les dates ou la quantité indiquées sont invalides." }
  }
  const maintenant = new Date()
  const dateAujourdhui = `${maintenant.getFullYear()}-${String(maintenant.getMonth() + 1).padStart(2, '0')}-${String(maintenant.getDate()).padStart(2, '0')}`
  if (startDate < dateAujourdhui) {
    return { error: 1, status: 400, data: "La date de début ne peut pas être passée." }
  }
  const nomClient = typeof customerName === 'string' ? customerName.trim() : ''
  if (!nomClient) {
    return { error: 1, status: 400, data: "Le nom du client est obligatoire." }
  }
  if (quantiteMaxReservee(idArticle, startDate, endDate) + Number(quantity) > article.stock) {
    return { error: 1, status: 409, data: "Le stock disponible est insuffisant pour cette période." }
  }

  const demande = {
    id: reservationsArticles.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1,
    articleId: idArticle,
    mode,
    startDate,
    endDate,
    quantity: Number(quantity),
    customerName: nomClient,
    status: 'confirmée',
  }
  reservationsArticles.push(demande)
  return { error: 0, data: demande }
}

function annulerReservationArticle(id) {
  const demande = reservationsArticles.find(item => item.id === Number(id))
  if (!demande) {
    return { error: 1, status: 404, data: "Réservation ou location introuvable." }
  }
  if (demande.status === 'annulée') {
    return { error: 1, status: 409, data: "Cette demande est déjà annulée." }
  }
  demande.status = 'annulée'
  return { error: 0, data: demande }
}

function supprimerArticle(id) {
  const index = articles.findIndex(item => item.id === id);
  if (index === -1) {
    return { error: 1, status: 404, data: "Article introuvable." };
  }
  if (reservationsArticles.some(demande => demande.articleId === id && demande.status !== 'annulée')) {
    return { error: 1, status: 409, data: "Cet article a des réservations ou locations en cours et ne peut pas être supprimé." };
  }
  articles.splice(index, 1);
  return { error: 0, data: true };
}

export default {
  creerStand,
  creerBoutique,
  creerRestaurant,
  creerArtiste,
  creerEvenement,
  supprimerStand,
  getAllStands,
  getStandById,
  modifierStand,
  modifierBoutique,
  modifierRestaurant,
  modifierArtiste,
  modifierEvenement,
  getAllArticles,
  getAllTypesArticles,
  creerTypeArticle,
  supprimerTypeArticle,
  chercherArticle,
  creerArticle,
  modifierArticle,
  supprimerArticle,
  getAllReservationsArticles,
  creerReservationArticle,
  annulerReservationArticle,
}