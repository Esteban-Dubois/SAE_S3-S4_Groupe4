<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PlanStands from '../components/PlanStands.vue'
import AfficherStandService from '../services/afficherstand.service.js'
import { placerStands } from '../services/plan.service.js'
import { stands, affectations } from '../datasource/plan.js'

const route = useRoute()
const router = useRouter()
const emplacements = ref([])
const nonPlaces = ref([])
const chargement = ref(true)
const erreur = ref('')

async function chargerPlan() {
  chargement.value = true
  erreur.value = ''
  try {
    const reponse = await AfficherStandService.getAllStands()
    if (reponse.error > 0) {
      erreur.value = 'Impossible de charger les stands. Réessaie dans un instant.'
    } else {
      const resultat = placerStands(stands, reponse.data, affectations)
      emplacements.value = resultat.emplacements
      nonPlaces.value = resultat.nonPlaces
    }
  } catch {
    erreur.value = 'Impossible de charger les stands. Réessaie dans un instant.'
  } finally {
    chargement.value = false
  }
}

function consulterStand(emplacement) {
  if (!emplacement || emplacement.prestataireId === null) return
  router.push({
    name: 'afficher_stand',
    params: { id: emplacement.prestataireId },
    query: { depuis: 'map', zone: emplacement.zone },
  })
}

function memoriserZone(zone) {
  const query = { ...route.query }
  if (zone) {
    query.zone = zone.code
  } else {
    delete query.zone
  }
  router.replace({ name: 'map', query: query })
}

onMounted(chargerPlan)
</script>

<template>
  <p v-if="chargement">Chargement des stands…</p>
  <div v-else-if="erreur" role="alert">
    <p>{{ erreur }}</p>
    <button type="button" @click="chargerPlan">Réessayer</button>
  </div>
  <template v-else>
    <PlanStands
      :emplacements="emplacements"
      :zone-initiale="String(route.query.zone || '')"
      @selection-zone="memoriserZone"
      @selection-stand="consulterStand"
    />
    <div v-if="nonPlaces.length > 0" class="non-places" role="status">
      <p>Certains stands n'ont pas pu être placés sur la carte :</p>
      <ul>
        <li v-for="item in nonPlaces" :key="item.prestataire.id">
          {{ item.prestataire.nom }} — {{ item.motif }}
        </li>
      </ul>
    </div>
  </template>
</template>

<style scoped>
.non-places { margin-top: 16px; }
</style>
