import { ref, computed } from 'vue'
import { defineStore } from 'pinia'


export const useGlobalStore = defineStore('globalStore', () => {

    const username=ref("")
    const role=ref("")
    const mail=ref("")
    const att=ref({})
    const isLoggedIn=computed(()=>{
        username  && role && mail
    })
    function logout(){
        username.value=""
        role.value=""
        mail.value=""
    }
    

  return { logout, username, role, mail, isLoggedIn, att}
})
