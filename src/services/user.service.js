import { useGlobalStore  } from "@/stores/globalStore";
function saveUser(dico){
    let data=JSON.parse(localStorage.getItem('data'));
    console.log(JSON.stringify(dico));
    if (!data){
        data={};
        data['user']={};
    }
    console.log(data);
    if (data['user'].hasOwnProperty(dico['name'])){
        console.log("User already exists");
        return;
    }
    data['user'][dico['name']]={};
    for (const cle of Object.keys(dico)){
        data['user'][dico['name']][cle]=dico[cle];
    }
    localStorage.setItem('data',JSON.stringify(data));
}
function logAsUser(name){
    let data=JSON.parse(localStorage.getItem('data'));
    if (!data || 
        !data.hasOwnProperty('user')||
        !(data['user']).hasOwnProperty(name)){
        return null;
    }
    else{
        data=data['user'][name];
        // à retravailler plus tard pour que ce soit potentiellement plus flexible, pas nécessaire pour le moment
        const store=useGlobalStore();
        store.att.name=name;
        //store.role=data['role'];
        store.att.mail=data['email'];
        console.log(store.att.mail);
        console.log("TEST");
    }
    
}
export { saveUser,logAsUser }