<template>
  <div>
    <h3>Informations Événement</h3>
    <div>
      <label for="categorie">Catégorie d'événement :</label>
      <input
        id="categorie"
        type="text"
        v-model="categorie"
        placeholder="Cosplay, Esport, Conférence..."
        required
      />
    </div>
    <div>
      <label for="emploiDuTemps">Emploi du temps :</label>
      <textarea
        id="emploiDuTemps"
        v-model="emploiDuTemps"
        placeholder="10h00 - Tournoi | 14h00 - Concours Cosplay..."
        required
      ></textarea>
    </div>
  </div>
</template>

<script setup>
const categorie = defineModel('categorie')
const emploiDuTemps = defineModel('emploiDuTemps')
</script>