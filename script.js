// FECHAS
const nacimiento = new Date("2008-12-30T00:00:00");
const novios = new Date("2024-03-13T00:00:00");

// CONTADOR
function actualizar() {
  const ahora = new Date();

  function calc(desde) {
    let diff = Math.floor((ahora - desde) / 1000);
    let dias = Math.floor(diff / 86400);
    diff %= 86400;
    let horas = Math.floor(diff / 3600);
    diff %= 3600;
    let minutos = Math.floor(diff / 60);
    let segundos = diff % 60;

    return `${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos`;
  }

  document.getElementById("nacimiento").textContent = calc(nacimiento);
  document.getElementById("novios").textContent = calc(novios);
}

setInterval(actualizar, 1000);
actualizar();

// FRASES
const frases = [
  "Eres calma, eres luz, eres hogar.",
  "Amarte es lo más bonito que me ha pasado.",
  "Tu sonrisa hace todo más bonito.",
  "Eres magia incluso en silencio.",
  "Contigo, todo tiene sentido."
];

let i = 0;
setInterval(() => {
  document.getElementById("frase").textContent = frases[i];
  i = (i + 1) % frases.length;
}, 4000);

// BOTONES
function mostrarAmor() {
  document.getElementById("pregunta").style.display = "block";
}

function respuestaSi() {
  document.getElementById("respuesta").textContent =
    "Sabía que sí 💖 Te amo más de lo que las palabras alcanzan.";
}

function respuestaNo() {
  document.getElementById("respuesta").textContent =
    "Vuelve a intentarlo… mi corazón insiste 💫";
}

function irSorpresa() {
  window.location.href = "sorpresa.html";
}
