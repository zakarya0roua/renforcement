// ===== Déjà prêt (ne pas modifier) =====
const API = "https://jsonplaceholder.typicode.com";

function attendre(ms) {
  return new Promise((ok) => setTimeout(ok, ms));
}

// ======================================================
// PARTIE A · CONSOLE (F12)
// Une fonction async par exercice, puis on l'appelle.
// Astuce : commente les appels des exercices déjà faits.
// ======================================================

// 1. Compte à rebours (async · await · attendre)

// async function decollage() {
//     for(i = 3 ; i > 0; i--){
//         await attendre(1000)
//         console.log(i)
//     }
//     await attendre(1000)
//     console.log("🚀 Décollage !")
// }
// decollage()

// 2. GET une tâche

// async function lireTach() {
//     const response = await axios.get(`${API}/todos/5`)
//     console.log(response.status)
//     console.log(response.data.completed)
// }

// lireTach()
// 3. GET les tâches de l'utilisateur 1 (params)

// async function utilisateur1() {
//     const response = await axios.get(`${API}/todos`, {
//         params: { userId: 1 }
//     })
//     const num = response.data;
//     console.log(num.length)
//     const filtration = num.filter((n) => n.completed === true)
//     console.log(filtration.length)
//     const tabl = num.map((e) => e.title)
//     console.table(tabl)
// }
// utilisateur1()

// 4. GET un utilisateur, puis ses tâches (2 await)

// async function utilisateur2() {
//   const response = await axios.get(`${API}/users/2`)
//   console.log(response.data.name)
//   console.log(response.data.email)
// }

// utilisateur2()

// 5. POST

// async function postData(){
//   const newObjet = {
//     userId: 1,
//     title: "Finir le TP",
//     completed: false,
//   }
//   const response = await axios.post(`${API}/todos`, newObjet)

//   console.log(response.data)

// }

// postData()

// 6. PUT

// async function putData() {
//   const taches = {
//     userId: 1,
//     id: 1,
//     title: "delectus aut autem",
//     completed: false,
//   };
//   const modifier = await { ...taches, completed: true };
//   const response = await axios.put(`${API}/todos/1`, modifier);

//   console.log(response.data);
// }

// putData();
// 7. DELETE
// async function SupprimerData() {
//   const response = await axios.delete(`${API}/todos/1`)
//   if(response.status){
//     console.log("🗑️ Tâche 1 supprimée.")
//   }
// }

// SupprimerData()

// 8. Erreur 404 (try / catch)

// async function lireTache(id) {
//   try{
//     const response = await axios.get(`${API}/todos/${id}`)
//     console.log(response.data.title)
//   }catch(error){
//     console.log(`❌ Tâche introuvable ${error}`)
//   }
// }

// lireTache(999)

// ======================================================
// PARTIE B · PAGE
// ======================================================

const liste = document.querySelector("#liste");
const message = document.querySelector("#message");
const form = document.querySelector("#form");
const champTitre = document.querySelector("#titre");
const nomUtilisateur = document.querySelector("#nomUtilisateur");
const finies = document.querySelector("#finies");
const nb = document.querySelector("#nb");

let taches = []; // notre copie locale des tâches
// 9. charger()

async function charger() {
  try {
    message.textContent = "⏳ Chargement… ";
    const userData = await axios.get(`${API}/users/1`);
    // console.log(userData)
    nomUtilisateur.textContent = userData.data.name;

    const respense = await axios.get(`${API}/todos`, { params: { userId: 1 } });
    taches = respense.data;
    // console.log(respense)
    message.textContent = "";
    afficher();
  } catch (error) {
    message.textContent = `❌ Impossible de charger les tâches`;
  }
}

charger();
// 10. afficher()

function afficher() {
  liste.innerHTML = "";
  liste.innerHTML = taches
    .map((tache) => {
      return `<li class="flex items-center gap-3 p-3">
        <button class="cocher text-xl" data-id="${tache.id}">${tache.completed ? "✅" : "⬜"}</button>    
        <p  class="${tache.completed ? "line-through text-slate-400" : ""} flex-1">${tache.title}</p>           
        <button class="supprimer text-slate-400 hover:text-red-600" data-id="${tache.id}">🗑️</button>
      </li>`;
    })
    .join("");
  let num = taches.filter((tache) => tache.completed);
  finies.textContent = num.length;
  nb.textContent = taches.length;

  const boutonsCocher = document.querySelectorAll(".cocher");
  const supprimer = document.querySelectorAll(".supprimer")
  // cocher les tacher par buton 
  boutonsCocher.forEach((btn) => {
    btn.addEventListener("click", () => {
      cocherTaches(btn.dataset.id);
    });
  });
  //suprimer par buton
  supprimer.forEach((btn) => {
    btn.addEventListener("click", () => {
      boutonsSupprimer(btn.dataset.id)
    })
  })
}

// 11. Ajouter (submit → POST)

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    if (champTitre.value.trim() === "") return;
    const newTache = {
      userId: 1,
      title: champTitre.value,
      completed: false,
    };
    const respense = await axios.post(`${API}/todos`, newTache);
    taches.unshift({ ...respense.data, id: respense.data.length+1 });
    champTitre.value = "";
    afficher();
  } catch {
    message.textContent = "❌ Impossible de Ajouter la tâche";
  }
});

// 12. Cocher (clic → PUT)

async function cocherTaches(id) {
  try {
    const tache = taches.find((fin) => fin.id === Number(id));
    const modifier = { ...tache, completed: !tache.completed };
    const respense = await axios.put(`${API}/todos/${id}`, modifier);
    taches = taches.map((tach) => {
      if (tach.id === Number(id)) {
        return respense.data;
      }
      return tach;
    });
    afficher();
  } catch (error){
    console.log(error)
    message.textContent = "❌ Impossible de modifier la tâche";
  }
}

// 13. Supprimer (clic → DELETE)

async function boutonsSupprimer(id) {
  try{
    await axios.delete(`${API}/todos/${id}`)
    
    taches = taches.filter((f) => f.id !== Number(id))

    
    afficher()

  }catch(error){
    message.textContent = "❌ Impossible de supprimer la tâche";
  }
}

