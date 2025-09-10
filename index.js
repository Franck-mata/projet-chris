// Calcul de vitesse (déjà présent)
document.getElementById("calcForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let distance = parseFloat(document.getElementById("distance").value);
  let temps = parseFloat(document.getElementById("temps").value);

  if (distance > 0 && temps > 0) {
    let vitesse = distance / temps;
    let vitesseMS = vitesse / 3.6;
    document.getElementById("resultat").innerHTML =
      `Vitesse = ${vitesse.toFixed(2)} km/h (${vitesseMS.toFixed(2)} m/s)`;
  } else {
    document.getElementById("resultat").innerHTML = "Veuillez entrer des valeurs valides.";
  }
});

// ------------------- Menu hamburger -------------------
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active"); // ouvre/ferme le menu
});
