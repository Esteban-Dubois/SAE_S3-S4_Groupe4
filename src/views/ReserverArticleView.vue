<template>
  <section>
    <h1>Réserver ou louer un article</h1>
    <p>Les demandes sont confirmées immédiatement selon le stock disponible sur les dates choisies.</p>

    <p v-if="message" :style="{ color: erreur ? 'red' : 'green' }" role="status">
      {{ message }}
    </p>

    <form v-if="articlesDisponibles.length > 0" @submit.prevent="envoyerDemande">
      <div>
        <label for="booking-article">Article : </label>
        <select id="booking-article" v-model.number="form.articleId" required @change="changerArticle">
          <option disabled value="">Choisir un article</option>
          <option v-for="article in articlesDisponibles" :key="article.id" :value="article.id">
            {{ article.name }} — {{ article.price }} €{{ article.rentable ? " / jour" : "" }}
          </option>
        </select>
      </div>

      <template v-if="articleActuel">
        <p>{{ articleActuel.description }}</p>
        <p>Stock total : {{ articleActuel.stock }}</p>
        <div>
          <label for="booking-mode">Demande : </label>
          <select id="booking-mode" v-model="form.mode" required>
            <option v-if="articleActuel.reservable" value="reservation">Réservation</option>
            <option v-if="articleActuel.rentable" value="location">Location</option>
          </select>
        </div>
        <div>
          <label for="booking-start">Du : </label>
          <input id="booking-start" v-model="form.startDate" type="date" :min="dateAujourdhui" required>
        </div>
        <div>
          <label for="booking-end">Au : </label>
          <input id="booking-end" v-model="form.endDate" type="date" :min="form.startDate || dateAujourdhui" required>
        </div>
        <div>
          <label for="booking-quantity">Quantité : </label>
          <input id="booking-quantity" v-model.number="form.quantity" type="number" min="1" :max="articleActuel.stock" required>
        </div>
        <div>
          <label for="booking-customer">Nom du client : </label>
          <input id="booking-customer" v-model.trim="form.customerName" required>
        </div>
        <button type="submit">Confirmer la demande</button>
      </template>
    </form>
    <p v-else>Aucun article réservable ou louable n'est disponible pour le moment.</p>

    <h2>Mes demandes</h2>
    <p v-if="!form.customerName">Saisissez votre nom pour afficher vos réservations et locations.</p>
    <p v-else-if="mesDemandes.length === 0">Aucune demande enregistrée pour ce nom.</p>
    <table v-else>
      <thead>
        <tr>
          <th>Article</th>
          <th>Type de demande</th>
          <th>Période</th>
          <th>Quantité</th>
          <th>État</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="demande in mesDemandes" :key="demande.id">
          <td>{{ nomArticle(demande.articleId) }}</td>
          <td>{{ demande.mode === "location" ? "Location" : "Réservation" }}</td>
          <td>Du {{ demande.startDate }} au {{ demande.endDate }}</td>
          <td>{{ demande.quantity }}</td>
          <td>{{ demande.status }}</td>
          <td>
            <button
              v-if="demande.status !== 'annulée'"
              type="button"
              @click="annulerDemande(demande.id)"
            >
              Annuler
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useArticlesStore } from "@/stores/articles.js";
import { useGlobalStore } from "@/stores/globalStore.js";

const articlesStore = useArticlesStore();
const globalStore = useGlobalStore();
const maintenant = new Date();
const dateAujourdhui = `${maintenant.getFullYear()}-${String(maintenant.getMonth() + 1).padStart(2, "0")}-${String(maintenant.getDate()).padStart(2, "0")}`;
const message = ref("");
const erreur = ref(false);
const form = reactive({
  articleId: "",
  mode: "",
  startDate: dateAujourdhui,
  endDate: dateAujourdhui,
  quantity: 1,
  customerName: globalStore.att.name || "",
});

const articlesDisponibles = computed(() =>
  articlesStore.listeArticles.filter(article => article.reservable || article.rentable),
);
const articleActuel = computed(() =>
  articlesDisponibles.value.find(article => article.id === Number(form.articleId)),
);
const mesDemandes = computed(() =>
  articlesStore.reservationsArticles
    .filter(demande =>
      demande.customerName.toLocaleLowerCase() === form.customerName.trim().toLocaleLowerCase(),
    )
    .sort((a, b) => b.id - a.id),
);

function changerArticle() {
  form.mode = articleActuel.value?.reservable ? "reservation" : "location";
}

function nomArticle(id) {
  return articlesStore.listeArticles.find(article => article.id === id)?.name ?? "Article supprimé";
}

async function envoyerDemande() {
  const response = await articlesStore.creerReservationArticle({ ...form });
  erreur.value = response.error !== 0;
  message.value = erreur.value
    ? response.data
    : "Votre demande a été confirmée.";
}

async function annulerDemande(id) {
  const response = await articlesStore.annulerReservationArticle(id);
  erreur.value = response.error !== 0;
  message.value = erreur.value
    ? response.data
    : "La demande a été annulée.";
}

onMounted(async () => {
  const [articlesResponse, demandesResponse] = await Promise.all([
    articlesStore.getAllArticles(),
    articlesStore.getAllReservationsArticles(),
  ]);
  if (articlesResponse.error !== 0 || demandesResponse.error !== 0) {
    erreur.value = true;
    message.value = articlesResponse.error !== 0 ? articlesResponse.data : demandesResponse.data;
  }
  if (articlesDisponibles.value.length > 0) {
    form.articleId = articlesDisponibles.value[0].id;
    changerArticle();
  }
});
</script>
