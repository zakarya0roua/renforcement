// ===== Data (do not modify) =====
const recitateurs = ["Al-Afasy", "Al-Husary", "Abdul Basit"];

const sourates = [
  {
    nom: "Al-Fatiha",
    recitateur: "Al-Afasy",
    duree: 1,
    type: "mecquoise",
    favori: true,
  },
  {
    nom: "Al-Mulk",
    recitateur: "Al-Husary",
    duree: 9,
    type: "mecquoise",
    favori: false,
  },
  {
    nom: "Yasin",
    recitateur: "Abdul Basit",
    duree: 15,
    type: "mecquoise",
    favori: true,
  },
  {
    nom: "Al-Hujurat",
    recitateur: "Al-Afasy",
    duree: 8,
    type: "médinoise",
    favori: true,
  },
  {
    nom: "An-Nasr",
    recitateur: "Al-Husary",
    duree: 1,
    type: "médinoise",
    favori: false,
  },
];

const nouveautes = [
  {
    nom: "Al-Kahf",
    recitateur: "Al-Ghamidi",
    duree: 35,
    type: "mecquoise",
    favori: false,
  },
];

let filtreActive = "tous";

const filtring = () => {
  if (filtreActive === "favoris") return sourates.filter((s) => s.favori);
  if (filtreActive === "tous") return sourates;

  return sourates.filter((s) => s.type === filtreActive);
};

const list = document.querySelector("#liste");

function display(sourate) {
  list.replaceChildren("");
  list.innerHTML = sourate
    .map(
      (element) =>
        `<li class="flex items-center gap-3 p-3">
        <span class="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">📖</span>
        <div class="flex-1">
          <p class="font-semibold">${element.nom}</p>
          <p class="text-sm text-slate-500">${element.recitateur} · ${element.type}</p>
        </div>
        <span class="text-sm text-slate-500">${element.duree} min</span>
        <button class="coeur text-xl" data-nom=${element.nom}>${element.favori === true ? "❤️" : "🤍"}</button>  
      </li>`,
    )
    .join("");
  if (sourate.length == 0) {
    list.innerHTML = `<li class="text-center p-6">there is no soura </li>`;
  }

  document.querySelector("#nb").textContent = sourate.length;
  document.querySelector("#duree").textContent = sourate.reduce(
    (acc, e) => acc + e.duree,
    0,
  );
  document.querySelector("#favoris").textContent = sourate.filter(
    (e) => e.favori === true,
  ).length;

  document.querySelectorAll(".coeur").forEach((c) => {
    c.addEventListener("click", () => {
      let soura = sourate.find((f) => f.nom === c.dataset.nom);

      soura.favori = !soura.favori;
      display(filtring());
    });
  });
}

display(sourates);

const filtre = document.querySelectorAll(".filtre");

filtre.forEach((button) => {
  button.addEventListener("click", () => {
    filtreActive = button.dataset.type;

    filtre.forEach((btn) => {
      btn.classList.remove("bg-emerald-600", "text-white");
      btn.classList.add("bg-white");
    });
    button.classList.remove("bg-white");
    button.classList.add("bg-emerald-600", "text-white");

    display(filtring());
  });
});
// 14. ajouter (submit) -->

const formulaire = document.getElementById("form");
const nomChamp = document.getElementById("nomChamp");
const recitateur = document.getElementById("recitateur");
const dureeChamp = document.getElementById("dureeChamp");
const type = document.getElementById("type");
const messageErreur = document.getElementById("erreur");

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = nomChamp.value.trim();
  const nomRecitateur = recitateur.value.trim();
  const dureeSourate = Number(dureeChamp.value.trim());
  const typeSourate = type.value;

  const nomExiste = sourates.map((sourate) => sourate.nom.toLocaleLowerCase());

  if (nom === "" || nomRecitateur === "" || dureeSourate <= 0) {
    messageErreur.textContent = "remplir le champs";
    messageErreur.classList.remove("hidden");
    return;
  }
  messageErreur.classList.add("hidden");
  if (nomExiste.includes(nom.toLocaleLowerCase())) {
    messageErreur.textContent = "sourate déjà existé";
    messageErreur.classList.remove("hidden");
    return;
  }
  messageErreur.classList.add("hidden");
  const nouvellesourate = {
    nom,
    recitateur: nomRecitateur,
    duree: dureeSourate,
    type: typeSourate,
    favori: false,
  };
  sourates.unshift(nouvellesourate);
  display(filtring());
});
