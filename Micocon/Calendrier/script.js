// Citation du jour
const citationEl = document.getElementById("citation");
const citations = [
  "Chaque petit pas est une victoire.",
  "Tu es plus forte que tu ne le crois.",
  "Respire. Tu fais de ton mieux.",
  "L’amour et la patience sont tes super-pouvoirs.",
  "Un jour à la fois, avec douceur."
];
const citationDuJour = citations[new Date().getDate() % citations.length];
citationEl.textContent = `"${citationDuJour}" – Anonyme`;

// Membres
const membres = {};
const select = document.getElementById("membreSelect");

function ajouterMembre() {
  const nom = document.getElementById("nomMembre").value;
  const couleur = document.getElementById("couleurMembre").value;

  if (nom && !membres[nom]) {
    membres[nom] = couleur;

    const li = document.createElement("li");
    li.textContent = `${nom} (${couleur})`;
    li.style.color = couleur;
    document.getElementById("listeMembres").appendChild(li);

    const option = document.createElement("option");
    option.value = nom;
    option.textContent = nom;
    select.appendChild(option);

    document.getElementById("nomMembre").value = "";
  }
}

// Calendrier
document.addEventListener('DOMContentLoaded', function () {
  const calendarEl = document.getElementById('calendrier');
  window.calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'fr',
    events: [],
    dateClick: function(info) {
      afficherEvenementsDuJour(info.dateStr);
    }
  });
  calendar.render();
});

// Ajouter RDV
function ajouterRdv() {
  const rdv = document.getElementById('rdv').value;
  const date = document.getElementById('date').value;
  const heure = document.getElementById('heure').value;
  const nomMembre = document.getElementById('membreSelect').value;
  const couleur = membres[nomMembre] || '#b88ca2';

  if (rdv && date) {
    window.calendar.addEvent({
      title: `${nomMembre} : ${rdv}`,
      start: date + (heure ? 'T' + heure : ''),
      color: couleur
    });

    // Réinitialiser les champs
    document.getElementById('rdv').value = "";
    document.getElementById('date').value = "";
    document.getElementById('heure').value = "";
    document.getElementById('membreSelect').value = "";
  }
}

// Pros
function ajouterPro() {
  const nom = document.getElementById("nomPro").value;
  const specialite = document.getElementById("specialitePro").value;
  const tel = document.getElementById("telPro").value;
  const email = document.getElementById("emailPro").value;

  if (nom && specialite) {
    const li = document.createElement("li");
    li.innerHTML = `
      <span><strong>${nom}</strong> – ${specialite}</span>
      <span>📞 ${tel || "non renseigné"}</span>
      <span>📧 ${email || "non renseigné"}</span>
      <button onclick="this.parentElement.remove()">🗑️ Supprimer</button>
    `;
    document.getElementById("listePros").appendChild(li);

    document.getElementById("nomPro").value = "";
    document.getElementById("specialitePro").value = "";
    document.getElementById("telPro").value = "";
    document.getElementById("emailPro").value = "";
  }
}

// RDV du jour
function afficherEvenementsDuJour(dateStr) {
  const events = calendar.getEvents().filter(event => {
    return event.startStr.startsWith(dateStr);
  });

  const liste = document.getElementById("listeJour");
  liste.innerHTML = "";

  if (events.length === 0) {
    liste.innerHTML = "<li>Aucun rendez-vous ce jour-là.</li>";
  } else {
    events.forEach(event => {
      const li = document.createElement("li");
      const heure = event.startStr.split("T")[1] || "heure non précisée";
      li.textContent = `${event.title} à ${heure}`;
      li.style.color = event.backgroundColor || "#b88ca2";
      liste.appendChild(li);
    });
  }
}

// Navigation interne à MiCocoon
function naviguer() {
  const choix = document.getElementById("navigation").value;

  if (choix === "accueil") {
    window.location.href = "../Accueil/index.html"; 
  } else if (choix === "budget") {
    window.location.href = "../Budget/index.html"; 
  } else if (choix === "rituels") {
    window.location.href = "../Rituels/index.html"; 
  }
}

function retourAccueil() {
  window.location.href = "../Accueil/index.html"; 
}
