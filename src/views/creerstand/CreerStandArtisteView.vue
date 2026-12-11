<template>
  <div>
    <h3>Informations Artiste</h3>
    <div>
      <label for="specialite">Spécialité :</label>
      <input
        id="specialite"
        type="text"
        v-model="specialite"
        placeholder="Illustration, Sculpture, Doublage..."
        required
      />
    </div>
    <div>
      <label for="activites">Activités proposées (démos, cours, etc.) :</label>
      <textarea
        id="activites"
        v-model="activites"
        placeholder="Démos live, cours de dessin, dédicaces..."
        required
      ></textarea>
    </div>
  </div>
</template>

<script setup>
const specialite = defineModel('specialite')
const activites = defineModel('activites')
</script>