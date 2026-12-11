<template>
  <div>
    <h2>Créer un stand</h2>

    <form @submit.prevent="validerCreation">
      <div>
        <label for="nom">Nom du stand :</label>
        <input id="nom" type="text" v-model="nom" required />
      </div>

      <div>
        <label for="desc">Description :</label>
        <textarea id="desc" v-model="desc" required></textarea>
      </div>

      <div>
        <label for="type">Type de stand :</label>
        <select id="type" v-model="type" required>
          <option value="" disabled>-- Choisir un type --</option>
          <option value="boutique">Boutique</option>
          <option value="restauration">Restauration</option>
          <option value="artiste">Artiste</option>
          <option value="evenement">Événement</option>
        </select>
      </div>

      <CreerStandBoutiqueView
        v-if="type === 'boutique'"
        v-model:nbArticles="nbArticles"
      />

      <CreerStandRestaurationView
        v-if="type === 'restauration'"
        v-model:nbProduits="nbProduits"
        v-model:allergenes="allergenes"
      />

      <CreerStandArtisteView
        v-if="type === 'artiste'"
        v-model:specialite="specialite"
        v-model:activites="activites"
      />

      <CreerStandEventView
        v-if="type === 'evenement'"
        v-model:categorie="categorie"
        v-model:emploiDuTemps="emploiDuTemps"
      />

      <button type="submit" v-if="type !== ''">Créer le stand</button>
    </form>

    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGererStandStore } from '@/stores/gererstand'
import CreerStandBoutiqueView from './CreerStandBoutiqueView.vue'
import CreerStandRestaurationView from './CreerStandRestaurationView.vue'
import CreerStandArtisteView from './CreerStandArtisteView.vue'
import CreerStandEventView from './CreerStandEventView.vue'

const store = useGererStandStore()

const nom = ref('')
const desc = ref('')
const type = ref('')

const nbArticles = ref(0)
const nbProduits = ref(0)
const allergenes = ref('')
const specialite = ref('')
const activites = ref('')
const categorie = ref('')
const emploiDuTemps = ref('')

const message = ref('')

async function validerCreation() {
  const idStand = await store.creerStand(nom.value, type.value, desc.value)

  if (idStand > 0) {
    if (type.value === 'boutique') {
      await store.creerBoutique(idStand, nbArticles.value)
    } else if (type.value === 'restauration') {
      await store.creerRestaurant(idStand, nbProduits.value, allergenes.value)
    } else if (type.value === 'artiste') {
      await store.creerArtiste(idStand, specialite.value, activites.value)
    } else if (type.value === 'evenement') {
      await store.creerEvenement(idStand, categorie.value, emploiDuTemps.value)
    }

    message.value = `Stand "${nom.value}" (ID : ${idStand}) créé avec succès !`

    nom.value = ''
    desc.value = ''
    type.value = ''
    nbArticles.value = 0
    nbProduits.value = 0
    allergenes.value = ''
    specialite.value = ''
    activites.value = ''
    categorie.value = ''
    emploiDuTemps.value = ''
  } else {
    message.value = "Erreur lors de la création du stand."
  }
}
</script>