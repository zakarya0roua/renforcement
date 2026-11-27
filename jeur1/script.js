let compteur = 0;
const valeur = document.querySelector("#valeur");

function afficher() {
  valeur.textContent = compteur;
  valeur.classList.toggle("text-red-400", compteur < 0);
  valeur.classList.toggle("text-emerald-400", compteur > 0);
  valeur.classList.toggle("text-white", compteur === 0);
}

document.querySelector("#plus").addEventListener("click", () => {
  compteur++;
  afficher();
});
document.querySelector("#moins").addEventListener("click", () => {
  compteur--;
  afficher();
});
document.querySelector("#reset").addEventListener("click", () => {
  compteur = 0;
  afficher();
});

