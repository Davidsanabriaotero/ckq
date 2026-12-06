"use strict";

// Fecha y zona horaria del cumpleaños. Cambia también el texto en index.html.
const birthday = new Date("2026-12-28T00:00:00-05:00");
const preview = new URLSearchParams(window.location.search).get("preview") === "1";
const steps = [...document.querySelectorAll(".step")];
const dots = [...document.querySelectorAll(".progress__dots i")];
const progressLabel = document.getElementById("progress-label");
const progressNumber = document.getElementById("progress-number");
const main = document.getElementById("main-content");
const flow = ["welcome", "intro", "envelope", "letter", "closing"];
const labels = ["BIENVENIDA", "INTRODUCCIÓN", "EL SOBRE", "LA CARTA", "UN DESEO"];
let currentStep = "";
let timer;

const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
const musicStatus = document.getElementById("music-status");
const melody = [
  [60, 64, 67, 72, 67, 64], [57, 60, 64, 69, 64, 60],
  [53, 57, 60, 69, 67, 60], [55, 59, 62, 67, 62, 59],
  [60, 64, 67, 76, 74, 72], [57, 60, 64, 72, 69, 64],
  [53, 57, 60, 69, 67, 65], [55, 59, 62, 67, 62, 59],
  [64, 67, 72, 79, 76, 72], [60, 64, 69, 76, 72, 69],
  [57, 60, 65, 74, 72, 69], [55, 59, 62, 71, 67, 62],
  [60, 64, 67, 72, 76, 72], [57, 60, 64, 69, 72, 69],
  [53, 57, 60, 69, 67, 62], [48, 55, 60, 64, 67, 72],
];
let audioContext;
let musicTimer;
let nextNoteTime;
let noteIndex = 0;
let musicPlaying = false;

function playNote(midi, time, volume, duration) {
  const frequency = 440 * 2 ** ((midi - 69) / 12);
  const envelope = audioContext.createGain();
  envelope.gain.setValueAtTime(0.0001, time);
  envelope.gain.exponentialRampToValueAtTime(volume, time + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  envelope.connect(audioContext.destination);
  [1, 2, 3].forEach((harmonic) => {
    const oscillator = audioContext.createOscillator();
    const harmonicGain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency * harmonic;
    harmonicGain.gain.value = [1, 0.2, 0.06][harmonic - 1];
    oscillator.connect(harmonicGain);
    harmonicGain.connect(envelope);
    oscillator.start(time);
    oscillator.stop(time + duration);
  });
}

function scheduleMusic() {
  nextNoteTime = Math.max(nextNoteTime, audioContext.currentTime + 0.02);
  while (nextNoteTime < audioContext.currentTime + 0.5) {
    const position = noteIndex % 6;
    const bar = melody[Math.floor(noteIndex / 6) % melody.length];
    playNote(bar[position], nextNoteTime, position === 0 ? 0.075 : 0.05, 1.4);
    if (position === 0) playNote(bar[0] - 12, nextNoteTime, 0.04, 2);
    nextNoteTime += 0.32;
    noteIndex = (noteIndex + 1) % (melody.length * 6);
  }
}

musicToggle.addEventListener("click", async () => {
  musicToggle.disabled = true;
  try {
    if (!audioContext) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) throw new Error("Audio no disponible en este navegador.");
      audioContext = new AudioContext();
    }
    if (musicPlaying) {
      clearInterval(musicTimer);
      await audioContext.suspend();
      musicPlaying = false;
      musicToggle.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Activar música";
    } else {
      await audioContext.resume();
      nextNoteTime = audioContext.currentTime + 0.05;
      scheduleMusic();
      musicTimer = setInterval(scheduleMusic, 250);
      musicPlaying = true;
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Pausar música";
    }
    musicStatus.textContent = "";
  } catch (error) {
    clearInterval(musicTimer);
    musicPlaying = false;
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Activar música";
    musicStatus.textContent = "No se pudo reproducir la música. Inténtalo de nuevo o revisa el audio del dispositivo.";
    console.error("Error al reproducir la música:", error);
  } finally {
    musicToggle.disabled = false;
  }
});

function renderParagraphs(id, paragraphs) {
  const container = document.getElementById(id);
  paragraphs.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    container.appendChild(paragraph);
  });
}

document.querySelectorAll("[data-destinataria]").forEach((element) => {
  element.textContent = textos.destinataria;
});
document.getElementById("story-text").textContent = textos.historia;
renderParagraphs("code-explanation", textos.mensajeCodigo);
document.getElementById("code-clue").textContent = textos.pistaCodigo;
document.getElementById("code-clue-highlight").textContent = textos.pistaDestacada;
document.getElementById("code-clue-end").textContent = textos.pistaFinal;
document.getElementById("code-postscript").textContent = textos.posdataCodigo;
document.getElementById("intro-title-text").textContent = textos.introduccion.titulo;
document.getElementById("intro-title-highlight").textContent = textos.introduccion.tituloDestacado;
document.getElementById("letter-title").textContent = textos.carta.titulo;
document.getElementById("letter-signature").textContent = textos.carta.firma;
renderParagraphs("intro-copy", textos.introduccion.parrafos);
renderParagraphs("letter-copy", textos.carta.parrafos);

function showStep(name, moveFocus = false) {
  if (!steps.some((step) => step.dataset.step === name)) {
    throw new Error(`Etapa desconocida: ${name}`);
  }
  currentStep = name;
  if (name === "welcome") {
    const early = Date.now() < birthday.getTime();
    document.getElementById("welcome-eyebrow").textContent = early ? "UNA SORPRESA PARA TI" : "EL DÍA POR FIN LLEGÓ";
    document.getElementById("welcome-message").textContent = early ? "Preparé algo especial para ti." : "Hoy es un día muy especial.";
  }
  steps.forEach((step) => {
    const active = step.dataset.step === name;
    step.hidden = !active;
    step.classList.toggle("is-active", active);
  });
  const index = flow.indexOf(name);
  progressLabel.textContent = name === "code" ? "CÓDIGO" : index < 0 ? "LA ESPERA" : labels[index];
  progressNumber.textContent = index < 0 ? "01 / 05" : `${String(index + 1).padStart(2, "0")} / 05`;
  dots.forEach((dot, dotIndex) => dot.classList.toggle("is-current", dotIndex === Math.max(index, 0)));
  if (moveFocus) {
    main.focus({ preventScroll: true });
    main.scrollIntoView({ behavior: "auto", block: "start" });
  }
}

function updateCountdown() {
  const remaining = birthday.getTime() - Date.now();
  if (remaining <= 0) {
    clearInterval(timer);
    if (currentStep === "countdown") showStep("code");
    return;
  }
  const totalSeconds = Math.floor(remaining / 1000);
  const values = {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor(totalSeconds / 3600) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => showStep(button.dataset.go, true));
});

const codeForm = document.getElementById("code-form");
const codeInput = document.getElementById("access-code");
const codeError = document.getElementById("code-error");
codeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (codeInput.value.trim() !== textos.codigo) {
    codeError.textContent = "Código incorrecto. Revisa la caja de regalo e inténtalo de nuevo.";
    codeInput.setAttribute("aria-invalid", "true");
    codeInput.focus();
    return;
  }
  codeError.textContent = "";
  codeInput.removeAttribute("aria-invalid");
  codeInput.value = "";
  showStep("welcome", true);
});
codeInput.addEventListener("input", () => {
  codeError.textContent = "";
  codeInput.removeAttribute("aria-invalid");
});

const debugButton = document.getElementById("debug-button");
if (location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
  debugButton.hidden = false;
  debugButton.addEventListener("click", () => {
    clearInterval(timer);
    showStep("code", true);
  });
}

if (preview || Date.now() >= birthday.getTime()) {
  showStep("code");
} else {
  showStep("countdown");
  updateCountdown();
  timer = setInterval(updateCountdown, 1000);
}
