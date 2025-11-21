// --- Calcul principal ---
function calculerBudget() {
  // --- Entrées ---
  let totalEntrees = 0;
  document.querySelectorAll("#entrees tr").forEach(row => {
    let inp = row.querySelector("input[type='number']");
    if (inp) totalEntrees += Number(inp.value);
  });
  document.getElementById("totalEntrees").innerText = totalEntrees;

  // --- Dépenses fixes ---
  let totalDepenses = 0;
  let depenses = [];
  document.querySelectorAll("#depenses tr").forEach(row => {
    let inp = row.querySelector("input[type='number']");
    if (inp) {
      let montant = Number(inp.value);
      totalDepenses += montant;
      let poste = row.querySelector("input[type='text']")?.value || row.cells[0].innerText;
      depenses.push({ poste, montant, cell: row.cells[2], row });
    }
  });
  document.getElementById("totalDepenses").innerText = totalDepenses;

  // --- Charges variables ---
  let totalVariables = 0;
  let variables = [];
  document.querySelectorAll("#variables tr").forEach(row => {
    let inp = row.querySelector("input[type='number']");
    if (inp) {
      let montant = Number(inp.value);
      totalVariables += montant;
      let poste = row.querySelector("input[type='text']")?.value || row.cells[0].innerText;
      variables.push({ poste, montant, cell: row.cells[2], row });
    }
  });
  document.getElementById("totalVariables").innerText = totalVariables;

  // --- Restant à charge ---
  let restant = totalEntrees - (totalDepenses + totalVariables);
  let restantDiv = document.getElementById("restant");
  restantDiv.innerText = "Restant à charge : " + restant + " €";
  restantDiv.style.color = restant >= 0 ? "green" : "red";

  // --- Pourcentages Dépenses fixes ---
  depenses.forEach(d => {
    let pct = totalDepenses > 0 ? Math.round((d.montant / totalDepenses) * 100) : 0;
    d.cell.innerText = pct + "%";
  });

  // --- Pourcentages Charges variables ---
  variables.forEach(v => {
    let pct = totalVariables > 0 ? Math.round((v.montant / totalVariables) * 100) : 0;
    v.cell.innerText = pct + "%";
  });

  // --- Poste le plus élevé (fixes + variables) ---
  let all = depenses.concat(variables);
  if (all.length > 0) {
    let max = all.reduce((a, b) => a.montant > b.montant ? a : b);
    all.forEach(d => {
      if (d.poste === max.poste) {
        d.cell.style.fontWeight = "bold";
        d.cell.style.color = "darkred";
        d.row.querySelector("input[type='text']").style.background = "#ffebee";
      } else {
        d.cell.style.fontWeight = "normal";
        d.cell.style.color = "black";
        d.row.querySelector("input[type='text']").style.background = "white";
      }
    });
  }
}

// --- Ajouter une entrée ---
function ajouterEntree() {
  let table = document.getElementById("entrees");
  let row = table.insertRow(table.rows.length - 1);
  row.innerHTML = `
    <td><input type="text" value="Nouvelle source"></td>
    <td><input type="number" value="0" onchange="calculerBudget()"></td>
  `;
}

// --- Ajouter une dépense fixe ---
function ajouterDepense() {
  let table = document.getElementById("depenses");
  let row = table.insertRow(table.rows.length - 1);
  row.innerHTML = `
    <td><input type="text" value="Nouveau poste"></td>
    <td><input type="number" value="0" onchange="calculerBudget()"></td>
    <td class="pourcentage"></td>
  `;
}

// --- Ajouter une charge variable ---
function ajouterVariable() {
  let table = document.getElementById("variables");
  let row = table.insertRow(table.rows.length - 1);
  row.innerHTML = `
    <td><input type="text" value="Nouvelle charge"></td>
    <td><input type="number" value="0" onchange="calculerBudget()"></td>
    <td class="pourcentage"></td>
  `;
}

// --- Bouton retour vers l'accueil ---
function retourAccueil() {
  window.location.href = "https://codepen.io/Manon-L-v-que/pen/JoXYbBB"; 
  // mets ici l’URL de ton Pen Accueil
}

// --- Menu déroulant ---
function naviguer() {
  const choix = document.getElementById("navigation").value;

  if (choix === "accueil") {
    window.location.href = "https://codepen.io/Manon-L-v-que/pen/JoXYbBB";
  } else if (choix === "calendrier") {
    window.location.href = "https://codepen.io/Manon-L-v-que/pen/QwyBxWx";
  } else if (choix === "rituels") {
    window.location.href = "https://codepen.io/Manon-L-v-que/pen/RNaLjEw";
  } else if (choix === "budget") {
    window.location.href = "https://codepen.io/tonpseudo/full/BUDGET_ID";
  }
}

// --- Initialisation ---
calculerBudget();
