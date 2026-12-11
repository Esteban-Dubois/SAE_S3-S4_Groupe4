import LocalSource from "@/services/localsource.service.js";

async function getAllArticlesFromLocalSource() {
  return LocalSource.getAllArticles();
}

async function getAllTypesArticlesFromLocalSource() {
  return LocalSource.getAllTypesArticles();
}

async function creerTypeArticleFromLocalSource(type) {
  return LocalSource.creerTypeArticle(type);
}

async function supprimerTypeArticleFromLocalSource(id) {
  return LocalSource.supprimerTypeArticle(id);
}

async function getAllReservationsArticlesFromLocalSource() {
  return LocalSource.getAllReservationsArticles();
}

async function creerReservationArticleFromLocalSource(demande) {
  return LocalSource.creerReservationArticle(demande);
}

async function annulerReservationArticleFromLocalSource(id) {
  return LocalSource.annulerReservationArticle(id);
}

async function chercherArticleFromLocalSource(id) {
  return LocalSource.chercherArticle(id);
}

async function creerArticleFromLocalSource(article) {
  return LocalSource.creerArticle(article);
}

async function modifierArticleFromLocalSource(id, article) {
  return LocalSource.modifierArticle(id, article);
}

async function supprimerArticleFromLocalSource(id) {
  return LocalSource.supprimerArticle(id);
}

async function getAllArticles() {
    let response = null;
    try {
        response = await getAllArticlesFromLocalSource();
    } catch (error) {
        response = { error: 1, data: "Erreur de connexion avec la base de données" };
    }
    return response;
}

async function chercherArticle(id) {
    let response = null;
    try {
        response = await chercherArticleFromLocalSource(id);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la recherche de l'article" };
    }
    return response;
}

async function getAllTypesArticles() {
    try {
        return await getAllTypesArticlesFromLocalSource();
    } catch (error) {
        return { error: 1, data: "Erreur lors du chargement des types d'articles" };
    }
}

async function creerTypeArticle(type) {
    try {
        return await creerTypeArticleFromLocalSource(type);
    } catch (error) {
        return { error: 1, data: "Erreur lors de la création du type d'article" };
    }
}

async function supprimerTypeArticle(id) {
    try {
        return await supprimerTypeArticleFromLocalSource(id);
    } catch (error) {
        return { error: 1, data: "Erreur lors de la suppression du type d'article" };
    }
}

async function creerArticle(article) {
    let response = null;
    try {
        response = await creerArticleFromLocalSource(article);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la création de l'article" };
    }
    return response;
}

async function modifierArticle(id, article) {
    let response = null;
    try {
        response = await modifierArticleFromLocalSource(id, article);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la modification de l'article" };
    }
    return response;
}

async function supprimerArticle(id) {
    let response = null;
    try {
        response = await supprimerArticleFromLocalSource(id);
    } catch (error) {
        response = { error: 1, data: "Erreur lors de la suppression de l'article" };
    }
    return response;
}

async function getAllReservationsArticles() {
    try {
        return await getAllReservationsArticlesFromLocalSource();
    } catch (error) {
        return { error: 1, data: "Erreur lors du chargement des réservations et locations" };
    }
}

async function creerReservationArticle(demande) {
    try {
        return await creerReservationArticleFromLocalSource(demande);
    } catch (error) {
        return { error: 1, data: "Erreur lors de la création de la réservation ou location" };
    }
}

async function annulerReservationArticle(id) {
    try {
        return await annulerReservationArticleFromLocalSource(id);
    } catch (error) {
        return { error: 1, data: "Erreur lors de l'annulation de la réservation ou location" };
    }
}

export default {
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
};
