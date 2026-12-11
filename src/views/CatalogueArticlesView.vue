<template>
  <div>
    <h1>Mes articles</h1>
    <p>Choisissez le stand auquel appartiennent les articles que vous gérez.</p>

    <div>
      <label for="article-provider">Prestataire / stand : </label>
      <select id="article-provider" v-model.number="prestataireId" @change="changerPrestataire">
        <option disabled value="">Choisir un stand</option>
        <option
          v-for="stand in standsStore.stands"
          :key="stand.id"
          :value="stand.id"
        >
          {{ stand.nom }}
        </option>
      </select>
    </div>

    <section>
      <h2>Types d'articles</h2>
      <form @submit.prevent="creerTypeArticle">
        <label for="article-type-name">Nouveau type : </label>
        <input id="article-type-name" v-model.trim="nouveauType" required>
        <button type="submit">Ajouter le type</button>
      </form>
      <p v-if="message" :style="{ color: erreur ? 'red' : 'green' }" role="status">{{ message }}</p>
      <p v-if="typesArticles.length === 0">Créez un type avant d'ajouter un article.</p>
      <ul v-else>
        <li v-for="type in typesArticles" :key="type.id">
          {{ type.name }}
          <button type="button" @click="supprimerTypeArticle(type.id)">Supprimer</button>
        </li>
      </ul>
    </section>

    <template v-if="prestataireActif">
      <h2>{{ articleEnEditionId === null ? "Créer un article" : "Modifier l'article" }}</h2>

      <form v-if="typesArticles.length > 0" @submit.prevent="enregistrerArticle">
        <div>
          <label for="article-name">Nom : </label>
          <input id="article-name" v-model.trim="form.name" required>
        </div>
        <div>
          <label for="article-description">Description : </label>
          <textarea id="article-description" v-model.trim="form.description" required></textarea>
        </div>
        <div>
          <label for="article-type">Type : </label>
          <select id="article-type" v-model.number="form.categoryId" required>
            <option disabled value="">Choisir un type</option>
            <option v-for="type in typesArticles" :key="type.id" :value="type.id">
              {{ type.name }}
            </option>
          </select>
        </div>
        <div>
          <label for="article-price">Prix (€ / jour si loué) : </label>
          <input id="article-price" v-model.number="form.price" type="number" min="0" step="0.01" required>
        </div>
        <div>
          <label for="article-stock">Stock disponible : </label>
          <input id="article-stock" v-model.number="form.stock" type="number" min="0" step="1" required>
        </div>
        <fieldset>
          <legend>Mise à disposition</legend>
          <label>
            <input v-model="form.reservable" type="checkbox">
            Réservable
          </label>
          <label>
            <input v-model="form.rentable" type="checkbox">
            Louable
          </label>
        </fieldset>
        <button type="submit">
          {{ articleEnEditionId === null ? "Créer l'article" : "Enregistrer les modifications" }}
        </button>
        <button v-if="articleEnEditionId !== null" type="button" @click="annulerEdition">
          Annuler
        </button>
      </form>

      <h2>Articles de {{ prestataireActif.nom }}</h2>
      <p v-if="articlesDuPrestataire.length === 0">Ce stand n'a pas encore d'article.</p>
      <table v-else>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Type</th>
            <th>Description</th>
            <th>Prix</th>
            <th>Stock disponible</th>
            <th>Mise à disposition</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="article in articlesDuPrestataire" :key="article.id">
            <td>{{ article.name }}</td>
            <td>{{ nomType(article.categoryId) }}</td>
            <td>{{ article.description }}</td>
            <td>{{ article.price }} €<span v-if="article.rentable"> / jour</span></td>
            <td>{{ article.stock }}</td>
            <td>{{ modesDisponibles(article) }}</td>
            <td>
              <template v-if="articleASupprimerId === article.id">
                <span>Confirmer la suppression ? </span>
                <button type="button" @click="supprimerArticle(article.id)">Confirmer</button>
                <button type="button" @click="articleASupprimerId = null">Annuler</button>
              </template>
              <template v-else>
                <button type="button" @click="preparerModification(article)">Modifier</button>
                <button type="button" @click="demanderSuppression(article.id)">Supprimer</button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useArticlesStore } from "@/stores/articles.js";
import { useAfficherStandStore } from "@/stores/afficherstand.js";

const articlesStore = useArticlesStore();
const standsStore = useAfficherStandStore();
const prestataireId = ref("");
const nouveauType = ref("");
const articleEnEditionId = ref(null);
const articleASupprimerId = ref(null);
const message = ref("");
const erreur = ref(false);
const form = reactive({
  name: "",
  description: "",
  price: 0,
  stock: 0,
  categoryId: "",
  rentable: false,
  reservable: false,
});

const typesArticles = computed(() => articlesStore.typesArticles);
const prestataireActif = computed(() =>
  standsStore.stands.find(
    stand => stand.id === Number(prestataireId.value),
  ),
);

const articlesDuPrestataire = computed(() =>
  articlesStore.listeArticles.filter(
    article => article.prestataireId === Number(prestataireId.value),
  ),
);

function viderFormulaire() {
  Object.assign(form, {
    name: "",
    description: "",
    price: 0,
    stock: 0,
    categoryId: typesArticles.value[0]?.id ?? "",
    rentable: false,
    reservable: false,
  });
  articleEnEditionId.value = null;
}

function nomType(id) {
  return typesArticles.value.find(type => type.id === id)?.name ?? "Type supprimé";
}

function modesDisponibles(article) {
  return [
    article.reservable ? "Réservation" : null,
    article.rentable ? "Location" : null,
  ].filter(Boolean).join(" / ");
}

function changerPrestataire() {
  viderFormulaire();
  articleASupprimerId.value = null;
  message.value = "";
  erreur.value = false;
}

function preparerModification(article) {
  Object.assign(form, {
    name: article.name,
    description: article.description,
    price: article.price,
    stock: article.stock,
    categoryId: article.categoryId,
    rentable: article.rentable,
    reservable: article.reservable,
  });
  articleEnEditionId.value = article.id;
  articleASupprimerId.value = null;
  message.value = "";
}

function annulerEdition() {
  viderFormulaire();
  message.value = "";
  erreur.value = false;
}

async function enregistrerArticle() {
  if (!form.rentable && !form.reservable) {
    erreur.value = true;
    message.value = "Choisissez au moins un mode de mise à disposition.";
    return;
  }
  const article = {
    ...form,
    prestataireId: Number(prestataireId.value),
  };
  const response = articleEnEditionId.value === null
    ? await articlesStore.creerArticle(article)
    : await articlesStore.modifierArticle(articleEnEditionId.value, article);

  erreur.value = response.error !== 0;
  message.value = erreur.value
    ? response.data
    : articleEnEditionId.value === null
      ? "L'article a bien été créé."
      : "L'article a bien été modifié.";
  if (!erreur.value) {
    viderFormulaire();
  }
}

async function creerTypeArticle() {
  const response = await articlesStore.creerTypeArticle({ name: nouveauType.value });
  erreur.value = response.error !== 0;
  message.value = erreur.value ? response.data : "Le type d'article a bien été créé.";
  if (!erreur.value) {
    nouveauType.value = "";
    if (!form.categoryId) form.categoryId = response.data.id;
  }
}

async function supprimerTypeArticle(id) {
  const response = await articlesStore.supprimerTypeArticle(id);
  erreur.value = response.error !== 0;
  message.value = erreur.value ? response.data : "Le type d'article a bien été supprimé.";
  if (!erreur.value && form.categoryId === Number(id)) {
    form.categoryId = typesArticles.value[0]?.id ?? "";
  }
}

function demanderSuppression(id) {
  articleASupprimerId.value = id;
  message.value = "";
  erreur.value = false;
}

async function supprimerArticle(id) {
  const response = await articlesStore.supprimerArticle(id);
  erreur.value = response.error !== 0;
  message.value = erreur.value ? response.data : "L'article a bien été supprimé.";
  if (!erreur.value) {
    articleASupprimerId.value = null;
    if (articleEnEditionId.value === id) {
      viderFormulaire();
    }
  }
}

onMounted(async () => {
  const [articlesResponse, typesResponse] = await Promise.all([
    articlesStore.getAllArticles(),
    articlesStore.getAllTypesArticles(),
  ]);
  if (articlesResponse.error !== 0 || typesResponse.error !== 0) {
    erreur.value = true;
    message.value = articlesResponse.error !== 0 ? articlesResponse.data : typesResponse.data;
  } else if (!form.categoryId) {
    form.categoryId = typesArticles.value[0]?.id ?? "";
  }
  standsStore.getAllStands();
});
</script>