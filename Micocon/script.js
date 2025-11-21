function ajouter() {
  const prenom = document.getElementById("prenom").value;
  const type = document.getElementById("type").value;

  if (prenom && type) {
    const li = document.createElement("li");
    li.textContent = type + " : " + prenom;

    // Quand on clique sur le prénom
    li.onclick = function() {
      if (type === "Parent") {
        // Redirection vers la page Calendrier
        window.location.href = "../Calendrier/index.html";
      } else if (type === "Enfant") {
        // Redirection vers la page Rituels
        window.location.href = "../Rituels/index.html";
      }
    };

    document.getElementById("liste").appendChild(li);

    // Réinitialiser les champs
    document.getElementById("prenom").value = "";
    document.getElementById("type").value = "";
  } else {
    alert("Merci de remplir le prénom et de choisir Parent ou Enfant.");
  }
}
