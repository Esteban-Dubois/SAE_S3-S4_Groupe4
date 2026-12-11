import LocalSource from "@/services/localsource.service.js";

async function creerStandFromLocalSource(nom, type, desc) {
    return LocalSource.creerStand(nom, type, desc);
}

async function creerBoutiqueFromLocalSource(idstand, nbArticles) {
    return LocalSource.creerBoutique(idstand, nbArticles);
}

async function creerRestaurantFromLocalSource(idstand, nbProduits, allergenes) {
    return LocalSource.creerRestaurant(idstand, nbProduits, allergenes);
}

async function creerArtisteFromLocalSource(idstand, specialite, activites) {
    return LocalSource.creerArtiste(idstand, specialite, activites);
}

async function creerEvenementFromLocalSource(idstand, categorie, emploiDuTemps) {
    return LocalSource.creerEvenement(idstand, categorie, emploiDuTemps);
}

async function supprimerStandFromLocalSource(id) {
    return LocalSource.supprimerStand(id);
}

async function modifierStandFromLocalSource(id, nom, desc) {
    return LocalSource.modifierStand(id, nom, desc);
}

async function modifierBoutiqueFromLocalSource(idstand, nbArticles) {
    return LocalSource.modifierBoutique(idstand, nbArticles);
}

async function modifierRestaurantFromLocalSource(idstand, nbProduits, allergenes) {
    return LocalSource.modifierRestaurant(idstand, nbProduits, allergenes);
}

async function modifierArtisteFromLocalSource(idstand, specialite, activites) {
    return LocalSource.modifierArtiste(idstand, specialite, activites);
}

async function modifierEvenementFromLocalSource(idstand, categorie, emploiDuTemps) {
    return LocalSource.modifierEvenement(idstand, categorie, emploiDuTemps);
}

async function creerStand(nom, type, desc) {
    let response = null;
    try {
        response = await creerStandFromLocalSource(nom, type, desc);
    } catch (error) {
        response = { error: 1, data: "Erreur de connexion avec la base de données" };
    }
    return response;
}

async function creerBoutique(idstand, nbArticles) {
    let response = null;
    try {
        response = await creerBoutiqueFromLocalSource(idstand, nbArticles);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la création de la boutique" };
    }
    return response;
}

async function creerRestaurant(idstand, nbProduits, allergenes) {
    let response = null;
    try {
        response = await creerRestaurantFromLocalSource(idstand, nbProduits, allergenes);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la création du restaurant" };
    }
    return response;
}

async function creerArtiste(idstand, specialite, activites) {
    let response = null;
    try {
        response = await creerArtisteFromLocalSource(idstand, specialite, activites);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la création du stand artiste" };
    }
    return response;
}

async function creerEvenement(idstand, categorie, emploiDuTemps) {
    let response = null;
    try {
        response = await creerEvenementFromLocalSource(idstand, categorie, emploiDuTemps);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la création du stand événement" };
    }
    return response;
}

async function supprimerStand(id) {
    let response = null;
    try {
        response = await supprimerStandFromLocalSource(id);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la suppression du stand" };
    }
    return response;
}

async function modifierStand(id, nom, desc) {
    let response = null;
    try {
        response = await modifierStandFromLocalSource(id, nom, desc);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la modification du stand" };
    }
    return response;
}

async function modifierBoutique(idstand, nbArticles) {
    let response = null;
    try {
        response = await modifierBoutiqueFromLocalSource(idstand, nbArticles);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la modification de la boutique" };
    }
    return response;
}

async function modifierRestaurant(idstand, nbProduits, allergenes) {
    let response = null;
    try {
        response = await modifierRestaurantFromLocalSource(idstand, nbProduits, allergenes);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la modification du restaurant" };
    }
    return response;
}

async function modifierArtiste(idstand, specialite, activites) {
    let response = null;
    try {
        response = await modifierArtisteFromLocalSource(idstand, specialite, activites);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la modification du stand artiste" };
    }
    return response;
}

async function modifierEvenement(idstand, categorie, emploiDuTemps) {
    let response = null;
    try {
        response = await modifierEvenementFromLocalSource(idstand, categorie, emploiDuTemps);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la modification du stand événement" };
    }
    return response;
}

export default {
    creerStand,
    creerBoutique,
    creerRestaurant,
    creerArtiste,
    creerEvenement,
    supprimerStand,
    modifierStand, 
    modifierBoutique, 
    modifierRestaurant,
    modifierArtiste,
    modifierEvenement
}