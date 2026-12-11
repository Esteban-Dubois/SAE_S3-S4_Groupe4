import { ref } from "vue";
import { defineStore } from "pinia";
import ArticlesService from "@/services/articles.service.js";

export const useArticlesStore = defineStore("articles", () => {
  const listeArticles = ref([]);
  const typesArticles = ref([]);
  const reservationsArticles = ref([]);

  async function getAllArticles() {
    const response = await ArticlesService.getAllArticles();
    if (response.error === 0) {
      listeArticles.value = response.data;
    }
    return response;
  }

  async function chercherArticle(id) {
    const response = await ArticlesService.chercherArticle(id);
    return response.error === 0 ? response.data : null;
  }

  async function getAllTypesArticles() {
    const response = await ArticlesService.getAllTypesArticles();
    if (response.error === 0) {
      typesArticles.value = response.data;
    }
    return response;
  }

  async function creerTypeArticle(type) {
    const response = await ArticlesService.creerTypeArticle(type);
    if (response.error === 0) {
      typesArticles.value.push(response.data);
    }
    return response;
  }

  async function supprimerTypeArticle(id) {
    const response = await ArticlesService.supprimerTypeArticle(id);
    if (response.error === 0) {
      typesArticles.value = typesArticles.value.filter(type => type.id !== Number(id));
    }
    return response;
  }

  async function creerArticle(article) {
    const response = await ArticlesService.creerArticle(article);
    if (response.error === 0) {
      const index = listeArticles.value.findIndex(item => item.id === response.data.id);
      if (index === -1) {
        listeArticles.value.push(response.data);
      } else {
        listeArticles.value[index] = response.data;
      }
    }
    return response;
  }

  async function modifierArticle(id, article) {
    const response = await ArticlesService.modifierArticle(id, article);
    if (response.error === 0) {
      const index = listeArticles.value.findIndex(item => item.id === id);
      if (index !== -1) {
        listeArticles.value[index] = response.data;
      }
    }
    return response;
  }

  async function supprimerArticle(id) {
    const response = await ArticlesService.supprimerArticle(id);
    if (response.error === 0) {
      listeArticles.value = listeArticles.value.filter(item => item.id !== id);
    }
    return response;
  }

  async function getAllReservationsArticles() {
    const response = await ArticlesService.getAllReservationsArticles();
    if (response.error === 0) {
      reservationsArticles.value = response.data;
    }
    return response;
  }

  async function creerReservationArticle(demande) {
    const response = await ArticlesService.creerReservationArticle(demande);
    if (response.error === 0) {
      reservationsArticles.value.push(response.data);
    }
    return response;
  }

  async function annulerReservationArticle(id) {
    const response = await ArticlesService.annulerReservationArticle(id);
    if (response.error === 0) {
      const index = reservationsArticles.value.findIndex(demande => demande.id === Number(id));
      if (index !== -1) {
        reservationsArticles.value[index] = response.data;
      }
    }
    return response;
  }

  return {
    listeArticles,
    typesArticles,
    reservationsArticles,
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
});
