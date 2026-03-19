// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
{ text: "Él la estaba esperando con una flor amarilla", time: 17 },
{ text: "Ella lo estaba soñando con la luz en su pupila", time: 23 },
{ text: "Y el amarillo del sol iluminaba la esquina", time: 29 },
{ text: "la esquina", time: 34 },
{ text: "Lo sentía tan cercano, lo sentía desde niña", time: 37 },
{ text: "Ella sabía que él sabía, que algún día pasaría", time: 43 },
{ text: "Que vendría a buscarla, con sus flores amarillas", time: 49 },
{ text: "No te apures no detengas, el instante del encuentro", time: 55 },
{ text: "Está dicho que es un hecho, no la pierdas no hay derecho", time: 61 },
{ text: "No te olvides, que la vida", time: 68 },
{ text: "Casi nunca está dormida", time: 72 },
{ text: "En ese bar tan desierto los esperaba el encuentro", time: 76 },
{ text: "el encuentro", time: 81 },
{ text: "Ella llegó en limosina amarilla por supuesto", time: 84 },
{ text: "Él se acercó de repente y la miró tan de frente", time: 90 },
{ text: "de frente", time: 95 },
{ text: "Toda una vida soñada y no pudo decir nada", time: 98 },
{ text: "Ella sabía que él sabía, que algún día pasaría", time: 104 },
{ text: "Que vendría a buscarla, con sus flores amarillas", time: 110 },
{ text: "No te apures no detengas, el instante del encuentro", time: 116 },
{ text: "Está dicho que es un hecho, no la pierdas no hay derecho", time: 122 },
{ text: "No te olvides, que la vida", time: 129 },
{ text: "Casi nunca está dormida", time: 133 },
{ text: "Ella sabía que él sabía, que algún día pasaría", time: 138 },
{ text: "Que vendría a buscarla, con sus flores amarillas", time: 144 },
{ text: "No te apures no detengas, el instante del encuentro", time: 150 },
{ text: "Está dicho que es un hecho, no la pierdas no hay derecho", time: 156 },
{ text: "No te olvides, que la vida", time: 163 },
{ text: "Casi nunca está dormida", time: 167 },
{ text: "Ella sabía que él sabía", time: 172 },
{ text: "Él sabía, ella sabía", time: 176 },
{ text: "Él sabía, ella sabía y se olvidaron", time: 180 },
{ text: "de sus flores amarillas", time: 184 },
  
];

// Animar las letras
function updateLyrics() {
  var time = (audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);