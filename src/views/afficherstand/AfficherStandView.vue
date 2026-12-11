<template>
  <div>
    <button v-if="route.query.depuis === 'map'" @click="revenirALaCarte" type="button">
      Retour à la carte
    </button>
    <button v-else @click="router.push({ name: 'liste_stands' })" type="button">
      Retour à la liste
    </button>

    <div v-if="afficherStore.standActuel">
      <div v-if="!enEdition">
        <h2>{{ afficherStore.standActuel.nom }}</h2>
        <p><strong>ID :</strong> {{ afficherStore.standActuel.id }}</p>
        <p><strong>Type :</strong> {{ afficherStore.standActuel.type }}</p>
        <p><strong>Description :</strong> {{ afficherStore.standActuel.desc }}</p>

        <div v-if="afficherStore.standActuel.type === 'boutique' && afficherStore.detailsActuel">
          <h3>Détails Boutique</h3>
          <p><strong>ID Boutique :</strong> {{ afficherStore.detailsActuel.id }}</p>
          <p><strong>Nombre d'articles :</strong> {{ afficherStore.detailsActuel.nbArticles }}</p>

          <h3>Articles de la boutique</h3>
          <ul v-if="articlesDeLaBoutique.length > 0">
            <li v-for="article in articlesDeLaBoutique" :key="article.id">
              <strong>{{ article.name }}</strong> - {{ article.price }} € (Stock : {{ article.stock }})
              <p>{{ article.description }}</p>
            </li>
          </ul>
          <p v-else>Aucun article disponible pour cette boutique.</p>
        </div>

        <div v-if="afficherStore.standActuel.type === 'restauration' && afficherStore.detailsActuel">
          <h3>Détails Restauration</h3>
          <p><strong>ID Restaurant :</strong> {{ afficherStore.detailsActuel.id }}</p>
          <p><strong>Nombre de produits :</strong> {{ afficherStore.detailsActuel.nbProduits }}</p>
          <img
            v-if="afficherStore.detailsActuel.allergenes"
            :src="afficherStore.detailsActuel.allergenes"
            alt="Liste des allergènes"
          />
        </div>

        <div v-if="afficherStore.standActuel.type === 'artiste' && afficherStore.detailsActuel">
          <h3>Détails Artiste</h3>
          <p><strong>ID Artiste :</strong> {{ afficherStore.detailsActuel.id }}</p>
          <p><strong>Spécialité :</strong> {{ afficherStore.detailsActuel.specialite }}</p>
          <p><strong>Activités :</strong> {{ afficherStore.detailsActuel.activites }}</p>
        </div>

        <div v-if="afficherStore.standActuel.type === 'evenement' && afficherStore.detailsActuel">
          <h3>Détails Événement</h3>
          <p><strong>ID Événement :</strong> {{ afficherStore.detailsActuel.id }}</p>
          <p><strong>Catégorie :</strong> {{ afficherStore.detailsActuel.categorie }}</p>
          <p><strong>Emploi du temps :</strong> {{ afficherStore.detailsActuel.emploiDuTemps }}</p>
        </div>

        <button @click="activerEdition" type="button">Modifier</button>
      </div>

      <form v-else @submit.prevent="validerModification">
        <h2>Modifier le stand (ID : {{ afficherStore.standActuel.id }})</h2>
        <p><strong>Type :</strong> {{ afficherStore.standActuel.type }}</p>

        <div>
          <label for="nom">Nom du stand :</label>
          <input id="nom" type="text" v-model="nom" required />
        </div>

        <div>
          <label for="desc">Description :</label>
          <textarea id="desc" v-model="desc" required></textarea>
        </div>

        <CreerStandBoutiqueView
          v-if="afficherStore.standActuel.type === 'boutique'"
          v-model:nbArticles="nbArticles"
        />

        <CreerStandRestaurationView
          v-if="afficherStore.standActuel.type === 'restauration'"
          v-model:nbProduits="nbProduits"
          v-model:allergenes="allergenes"
        />

        <CreerStandArtisteView
          v-if="afficherStore.standActuel.type === 'artiste'"
          v-model:specialite="specialite"
          v-model:activites="activites"
        />

        <CreerStandEventView
          v-if="afficherStore.standActuel.type === 'evenement'"
          v-model:categorie="categorie"
          v-model:emploiDuTemps="emploiDuTemps"
        />

        <button type="submit">Enregistrer</button>
        <button @click="enEdition = false" type="button">Annuler</button>
      </form>

      <p v-if="message">{{ message }}</p>
    </div>

    <p v-else>Stand introuvable.</p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAfficherStandStore } from '@/stores/afficherstand'
import { useGererStandStore } from '@/stores/gererstand'
import { useArticlesStore } from '@/stores/articles'
import CreerStandBoutiqueView from '@/views/creerstand/CreerStandBoutiqueView.vue'
import CreerStandRestaurationView from '@/views/creerstand/CreerStandRestaurationView.vue'
import CreerStandArtisteView from '@/views/creerstand/CreerStandArtisteView.vue'
import CreerStandEventView from '@/views/creerstand/CreerStandEventView.vue'

const route = useRoute()
const router = useRouter()
const afficherStore = useAfficherStandStore()
const gererStore = useGererStandStore()
const articlesStore = useArticlesStore()

const enEdition = ref(false)
const message = ref('')

const nom = ref('')
const desc = ref('')
const nbArticles = ref(0)
const nbProduits = ref(0)
const allergenes = ref('')
const specialite = ref('')
const activites = ref('')
const categorie = ref('')
const emploiDuTemps = ref('')

const articlesDeLaBoutique = computed(() => {
  if (!afficherStore.standActuel || afficherStore.standActuel.type !== 'boutique') {
    return []
  }
  return articlesStore.listeArticles.filter(
    article => article.prestataireId === afficherStore.standActuel.id
  )
})

async function chargerStand(id) {
  await afficherStore.getStandById(id)
  if (afficherStore.standActuel && afficherStore.standActuel.type === 'boutique') {
    await articlesStore.getAllArticles()
  }
}

onMounted(() => {
  chargerStand(route.params.id)
})

watch(() => route.params.id, (newId) => {
  if (newId) {
    enEdition.value = false
    message.value = ''
    chargerStand(newId)
  }
})

function revenirALaCarte() {
  router.push({ name: 'map', query: { zone: route.query.zone } })
}

function activerEdition() {
  nom.value = afficherStore.standActuel.nom
  desc.value = afficherStore.standActuel.desc

  if (afficherStore.standActuel.type === 'boutique' && afficherStore.detailsActuel) {
    nbArticles.value = afficherStore.detailsActuel.nbArticles
  } else if (afficherStore.standActuel.type === 'restauration' && afficherStore.detailsActuel) {
    nbProduits.value = afficherStore.detailsActuel.nbProduits
    allergenes.value = afficherStore.detailsActuel.allergenes
  } else if (afficherStore.standActuel.type === 'artiste' && afficherStore.detailsActuel) {
    specialite.value = afficherStore.detailsActuel.specialite
    activites.value = afficherStore.detailsActuel.activites
  } else if (afficherStore.standActuel.type === 'evenement' && afficherStore.detailsActuel) {
    categorie.value = afficherStore.detailsActuel.categorie
    emploiDuTemps.value = afficherStore.detailsActuel.emploiDuTemps
  }

  message.value = ''
  enEdition.value = true
}

async function validerModification() {
  const idStand = afficherStore.standActuel.id
  const succesStand = await gererStore.modifierStand(idStand, nom.value, desc.value)

  if (succesStand) {
    if (afficherStore.standActuel.type === 'boutique') {
      await gererStore.modifierBoutique(idStand, nbArticles.value)
    } else if (afficherStore.standActuel.type === 'restauration') {
      await gererStore.modifierRestaurant(idStand, nbProduits.value, allergenes.value)
    } else if (afficherStore.standActuel.type === 'artiste') {
      await gererStore.modifierArtiste(idStand, specialite.value, activites.value)
    } else if (afficherStore.standActuel.type === 'evenement') {
      await gererStore.modifierEvenement(idStand, categorie.value, emploiDuTemps.value)
    }

    await afficherStore.getStandById(idStand)
    enEdition.value = false
    message.value = "Modifications enregistrées."
  } else {
    message.value = "Erreur lors de la modification."
  }
}
</script>