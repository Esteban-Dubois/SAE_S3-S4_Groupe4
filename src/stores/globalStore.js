import { ref, computed } from 'vue'
import { defineStore } from 'pinia'


export const useGlobalStore = defineStore('globalStore', () => {

    const nickname=ref("")
    const name=ref("")
    const role=ref("")
    const mail=ref("")
    const att=ref({})
    const isLoggedIn = computed(() =>
        !!(nickname.value && role.value && mail.value)
    )
    function logout(){
        username.value=""
        role.value=""
        mail.value=""
    }
    

  return { logout, nickname, role, mail, isLoggedIn, att}
})
