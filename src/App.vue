<template>
    <div>
        <h1>Convention culture pop</h1>
        <p v-if="store.att.name">Connecté en tant que: {{ store.att.name }}</p>
        <router-link to="/stand/creer" custom v-slot="{ navigate }">
            <button @click="navigate" type="button">CREER</button>
        </router-link>
        <router-link to="/stand/supprimer" custom v-slot="{ navigate }">
            <button @click="navigate" type="button">SUPPRIMER</button>
        </router-link>
        <router-link to="/stands" custom v-slot="{ navigate }">
            <button @click="navigate" type="button">AFFICHER LES STANDS</button>
        </router-link>
        <router-link to="/articles/catalogue" custom v-slot="{ navigate }">
            <button @click="navigate" type="button">MES ARTICLES</button>
        </router-link>
        <router-link to="/articles/reserver" custom v-slot="{ navigate }">
            <button @click="navigate" type="button">RÉSERVER / LOUER</button>
        </router-link>
        <router-link to="/user/create" custom v-slot="{ navigate }">
            <button @click="navigate" type="button">CREER COMPTE</button>
        </router-link>
        <router-link to="/map" custom v-slot="{ navigate }">
            <button @click="navigate" type="button">MAP</button>
        </router-link>
    </div>
    <router-view></router-view>
</template>

<script setup>
import { useGlobalStore } from './stores/globalStore';
const store = useGlobalStore();
</script>

<style scoped></style>
