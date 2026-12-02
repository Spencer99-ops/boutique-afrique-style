// Récupération des éléments de la page
const formulaire = document.getElementById("formContact");
const retour = document.getElementById("retour");

// Quand on clique sur « Envoyer »
formulaire.addEventListener("submit", function (e) {
  // Empêche le rechargement de la page
  e.preventDefault();

  // On lit les valeurs, sans les espaces au début et à la fin
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (nom === "" || email === "" || message === "") {
    // Au moins un champ est vide
    retour.textContent = "Veuillez remplir tous les champs.";
    retour.className = "retour erreur";
  } else {
    // Tout est rempli
    retour.textContent = "Merci " + nom + ", votre message a bien été envoyé !";
    retour.className = "retour succes";
    formulaire.reset();
  }
});