// --- Données membres (stockées en localStorage)
let membres = JSON.parse(localStorage.getItem("membres")) || [];
let membreActif = null;

// --- Ajouter un membre
function ajouterMembre() {
  const prenom = document.getElementById("prenom").value.trim();
  const couleur = document.getElementById("couleur").value;
  if (!prenom) return;

  const id = prenom.toLowerCase().replace(/\s+/g, "-");
  membres.push({ id, nom: prenom, couleur, pictos: [] });
  localStorage.setItem("membres", JSON.stringify(membres));
  genererColonnes();
  document.getElementById("prenom").value = "";
}

// --- Générer les colonnes enfants
function genererColonnes() {
  const container = document.getElementById("rituelsContainer");
  container.innerHTML = "";

  membres.forEach(m => {
    if (!m.pictos) m.pictos = []; // sécurité

    let div = document.createElement("div");
    div.className = "rituel";
    div.id = m.id;

    let titre = document.createElement("h3");
    titre.textContent = m.nom;
    titre.style.color = m.couleur;
    div.appendChild(titre);

    let ul = document.createElement("div");
    ul.className = "liste";
    div.appendChild(ul);

    // Affiche les pictos déjà choisis
    m.pictos.forEach(p => {
      ul.appendChild(creerTache(p.nom, p.icon));
    });

    // Bouton pour ouvrir le catalogue
    let bouton = document.createElement("button");
    bouton.textContent = "➕ Choisir pictos";
    bouton.onclick = () => ouvrirCatalogue(m.id);
    div.appendChild(bouton);

    container.appendChild(div);
  });
}

// --- Ouvrir / fermer le catalogue
function ouvrirCatalogue(id) {
  membreActif = id;
  document.getElementById("catalogueModal").style.display = "block";
}
function fermerCatalogue() {
  document.getElementById("catalogueModal").style.display = "none";
  membreActif = null;
}

// --- Sélection d’un pictogramme
function selectionnerPicto(el) {
  const nom = el.getAttribute("data-nom");
  const icon = el.getAttribute("data-icon");

  let membre = membres.find(m => m.id === membreActif);
  if (!membre) return;
  if (!membre.pictos) membre.pictos = [];

  // Évite doublons
  if (membre.pictos.some(p => p.nom === nom)) return;

  membre.pictos.push({ nom, icon });
  localStorage.setItem("membres", JSON.stringify(membres));
  genererColonnes();
}

// --- Création d’une tâche
function creerTache(nom, iconUrl) {
  const div = document.createElement("div");
  div.className = "tache";
  div.onclick = () => validerTache(div);

  const img = document.createElement("img");
  img.src = iconUrl;
  img.alt = nom;
  img.width = 48;

  const span = document.createElement("span");
  span.textContent = nom;

  div.appendChild(img);
  div.appendChild(span);
  return div;
}

// --- Interaction enfant (clic sur tâche)
function validerTache(el) {
  el.classList.add("tache-faite");
  el.parentNode.appendChild(el); // déplace à la fin
}

// --- Initialisation
genererColonnes();

// --- Catalogue de pictos (Flaticon ou autre)
// --- Filtrer les pictos avec la barre de recherche
document.getElementById("searchPicto").addEventListener("input", function() {
  const search = this.value.toLowerCase();
  const pictos = document.querySelectorAll(".catalogue .picto");

  pictos.forEach(p => {
    const nom = p.getAttribute("data-nom").toLowerCase();
    if (nom.includes(search)) {
      p.style.display = "block"; // affiche si correspond
    } else {
      p.style.display = "none";  // cache sinon
    }
  });
});

const catalogue = document.querySelector(".catalogue");
const pictos = [
  { nom: "Se réveiller", icon: "https://cdn-icons-png.flaticon.com/128/2228/2228219.png" },
  { nom: "Petit déjeuner", icon: "https://cdn-icons-png.flaticon.com/128/4773/4773463.png" },
  { nom: "S'habiller", icon: "https://cdn-icons-png.flaticon.com/128/6753/6753189.png" },
  { nom: "Mettre son pyjama", icon: "https://cdn-icons-png.flaticon.com/128/2892/2892081.png"},
  { nom: "Se doucher", icon: "https://cdn-icons-png.flaticon.com/128/7055/7055660.png" },
  { nom: "Se brosser les dents", icon: "https://cdn-icons-png.flaticon.com/128/18470/18470454.png" },
  { nom: "Faire son lit", icon: "https://cdn-icons-png.flaticon.com/128/5114/5114312.png" },
  { nom: "Lecture", icon: "https://cdn-icons-png.flaticon.com/128/12691/12691092.png" },
 { nom: "Orthophoniste", icon: "https://cdn-icons-png.flaticon.com/128/978/978960.png"}, { nom: "Cartable", icon: "https://cdn-icons-png.flaticon.com/128/3976/3976383.png" },
  { nom: "Manteaux", icon: "https://cdn-icons-png.flaticon.com/128/4427/4427232.png" },
  { nom: " Chaussures", icon: "https://cdn-icons-png.flaticon.com/128/2123/2123029.png"},
  { nom: "Chaussons", icon: "https://cdn-icons-png.flaticon.com/128/5906/5906201.png"},
  { nom: "École", icon: "https://cdn-icons-png.flaticon.com/128/2602/2602414.png" },
  { nom: "Maison", icon: "https://cdn-icons-png.flaticon.com/128/6830/6830146.png" },
  { nom: "Fête d'anniversaire", icon: "https://cdn-icons-png.flaticon.com/128/2454/2454297.png" },
  { nom: "Psychomotricité", icon: "https://cdn-icons-png.flaticon.com/128/18514/18514401.png"},
  { nom: "Ergothérapeute", icon: "https://cdn-icons-png.flaticon.com/128/17527/17527796.png"},
  { nom: "Psychologue", icon: "https://cdn-icons-png.flaticon.com/128/3590/3590261.png"},
  { nom: "Sport", icon: "https://cdn-icons-png.flaticon.com/128/4163/4163684.png" },
  { nom: "Ranger", icon: "https://cdn-icons-png.flaticon.com/128/4652/4652225.png" },
  { nom: "Jouer", icon: "https://cdn-icons-png.flaticon.com/128/4101/4101420.png" },
  { nom: "Manger", icon: "https://cdn-icons-png.flaticon.com/128/4252/4252424.png" },
  { nom: "Faire les devoirs", icon: "https://cdn-icons-png.flaticon.com/128/2941/2941580.png"},
  { nom: "Aller au docteur", icon: "https://cdn-icons-png.flaticon.com/128/1713/1713522.png"},
  { nom: "Faire du vélo", icon: "https://cdn-icons-png.flaticon.com/128/5566/5566745.png" },
  { nom: "Activité manuelle", icon: "https://cdn-icons-png.flaticon.com/128/3586/3586519.png" },
  { nom: "Aller faire les courses", icon: "https://cdn-icons-png.flaticon.com/128/3514/3514242.png"},
  { nom: "Aller dormir", icon: "https://cdn-icons-png.flaticon.com/128/1830/1830852.png"},
  { nom: "Se laver les mains", icon: "https://cdn-icons-png.flaticon.com/128/2755/2755820.png"},
  { nom: "Cuisiner", icon: "https://cdn-icons-png.flaticon.com/128/1830/1830839.png"}
];

// Génération dynamique du catalogue
pictos.forEach(p => {
  const div = document.createElement("div");
  div.className = "picto";
  div.setAttribute("data-nom", p.nom);
  div.setAttribute("data-icon", p.icon);
  div.onclick = () => selectionnerPicto(div);

  const img = document.createElement("img");
  img.src = p.icon;
  const span = document.createElement("span");
  span.textContent = p.nom;

  div.appendChild(img);
  div.appendChild(span);
  catalogue.appendChild(div);
});
// --- Reset pictos (vide les pictos mais garde les colonnes)
function resetPictos() {
  if (confirm("Voulez-vous vraiment effacer tous les pictos ?")) {
    membres.forEach(m => {
      m.pictos = []; // vide le tableau pictos de chaque membre
    });
    localStorage.setItem("membres", JSON.stringify(membres));
    genererColonnes(); // régénère l’affichage
  }
}

// --- Reset colonnes (supprime tous les membres et colonnes)
function resetColonnes() {
  if (confirm("Voulez-vous vraiment supprimer toutes les colonnes enfants ?")) {
    membres = []; // vide complètement le tableau des membres
    localStorage.removeItem("membres"); // efface du localStorage
    genererColonnes(); // régénère l’affichage (donc vide)
  }
}

function naviguer() {

  const choix = document.getElementById("navigation").value;

  if (choix === "accueil") {

    window.location.href = "https://codepen.io/Manon-L-v-que/pen/JoXYbBB"; // ton Pen accueil

  } else if (choix === "budget") {

    window.location.href = "https://codepen.io/Manon-L-v-que/pen/ogxxjOr"; // ton Pen budget

  } else if (choix === "calendrier") {

    window.location.href = "https://codepen.io/Manon-L-v-que/pen/QwyBxWx"; // futur Pen calendrier

  }

}
function retourAccueil() {

  window.location.href = "https://codepen.io/Manon-L-v-que/pen/JoXYbBB"; // mets ici l'URL de ton Pen accueil

}