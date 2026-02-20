let score = 0;

const types = [
  { couleur: "#ff4757", points: 10, vitesse: 1.5 },
  { couleur: "#ffa502", points: 20, vitesse: 2.5 },
  { couleur: "#2ed573", points: 30, vitesse: 3.5 },
  { couleur: "#1e90ff", points: 50, vitesse: 5 },
];

function exploser(ballon, points) {
  // Afficher les points gagnés
  const txt = document.createElement("div");
  txt.textContent = "+" + points;
  txt.style.cssText = `
    position: absolute;
    left: ${ballon.style.left};
    top: ${ballon.style.top};
    color: white;
    font-size: 24px;
    font-weight: bold;
    pointer-events: none;
    transition: all 0.5s;
    z-index: 10;
  `;
  document.getElementById("jeu").appendChild(txt);
  setTimeout(() => { txt.style.top = parseInt(txt.style.top) - 50 + "px"; txt.style.opacity = "0"; }, 10);
  setTimeout(() => txt.remove(), 500);
}

function creerBallon() {
  const jeu = document.getElementById("jeu");
  const ballon = document.createElement("div");
  ballon.classList.add("ballon");

  const type = types[Math.floor(Math.random() * types.length)];
  ballon.style.background = type.couleur;
  ballon.style.boxShadow = `0 0 15px ${type.couleur}`;
  ballon.style.width = "70px";
  ballon.style.height = "70px";

  let x = Math.random() * 720;
  let y = 500;
  ballon.style.left = x + "px";
  ballon.style.top = y + "px";

  let cliqué = false;

  ballon.addEventListener("click", () => {
    if (cliqué) return;
    cliqué = true;
    score += type.points;
    document.getElementById("score").textContent = score;
    exploser(ballon, type.points);
    ballon.remove();
  });

  jeu.appendChild(ballon);

  const interval = setInterval(() => {
    if (cliqué) { clearInterval(interval); return; }
    y -= type.vitesse;
    ballon.style.top = y + "px";
    if (y < -70) {
      ballon.remove();
      clearInterval(interval);
    }
  }, 16);
}

setInterval(creerBallon, 800);