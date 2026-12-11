<template>
    Nom: <input v-model="data.name" value="laurent"></input></br>
    Prénom: <input v-model="data.nickname" value="jeofres"></input></br>
    E-Mail: <input v-model="data.email" value="lojofre@test.gmail"></input></br>
    Role: <input v-model="data.role"></input></br>
    MDP: <input v-model="data.password" value="1234"></input></br>
    <button  @click="console.log(data)">Display</button>
    <button  @click="save()">TestSave</button>
    <button  @click="logAsUser(data.name)">Login</button>
</template>
<script setup>
import { ref } from 'vue'
import { logAsUser, saveUser } from '@/services/user.service';
let data= ref({});
function save(){
    saveUser(data.value);
}
// LIGNES CI-DESSOUS TEMPORAIRES, POUR TESTS PLUS RAPIDES
data.value.name='name';
data.value.nickname='nickname';
data.value.email='email';
data.value.role='admin';
data.value.password='password';

</script>