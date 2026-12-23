const panels = [...document.querySelectorAll(".panel")];
const startBtn = document.getElementById("startBtn");
const answersEl = document.getElementById("answers");
const questionEl = document.getElementById("question");
const hintEl = document.getElementById("questionHint");
const stepLabel = document.getElementById("stepLabel");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const soundBtn = document.getElementById("soundBtn");
const soundText = document.getElementById("soundText");

const questions = [
  { q:"Kamu suka suasana Natal?", hint:"Pilih jawaban yang paling menggambarkan dirimu.", answers:["Suka banget! ✨","Biasa saja, yang penting berkumpul.","Paling suka makanan Natal! 🍪"], replies:["Berarti kita punya satu kesukaan yang sama!","Yang penting kehangatan dan kebersamaan, ya.","Nah, bagian itu memang susah ditolak!"] },
  { q:"Kalau dapat hadiah Natal, kamu pilih apa?", hint:"Tidak ada jawaban yang salah.", answers:["Hadiah kejutan 🎁","Waktu bersama orang tersayang","Damai, sehat, dan bahagia"], replies:["Kejutan kecil memang selalu menyenangkan.","Itu hadiah yang tidak ternilai.","Pilihan terbaik. Semoga semuanya datang untukmu."] },
  { q:"Coba tebak, apa hadiah Natal terbaik?", hint:"Pilih satu jawaban untuk membuka kejutan berikutnya.", answers:["Barang yang mahal","Kasih dan perhatian","Libur panjang 😄"], replies:["Boleh juga, siapa yang tidak mau?","Betul! Hal sederhana bisa sangat berarti.","Jujur sekali. Semoga liburnya menyenangkan!"] },
  { q:"Satu pertanyaan terakhir...", hint:"Siap menerima doa dan ucapan Natal?", answers:["Siap! ❤️","Tentu saja!","Buka sekarang! 🎄"], replies:["Kalau begitu, ada pesan untukmu.","Semoga pesan ini membuatmu tersenyum.","Kejutannya sudah menunggu!"] }
];
let current = 0;
let chosen = false;

// Gentle original bell-like melody made with Web Audio; starts only after user interaction.
let audioCtx, melodyTimer, noteIndex = 0, musicOn = false;
const melody = [523.25,659.25,783.99,659.25,587.33,698.46,783.99,698.46,523.25,587.33,659.25,523.25];
function playNote(freq, duration=.42) {
  if (!audioCtx || !musicOn) return;
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = "sine"; osc.frequency.value = freq;
  gain.gain.setValueAtTime(.0001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(.075, audioCtx.currentTime + .025);
  gain.gain.exponentialRampToValueAtTime(.0001, audioCtx.currentTime + duration);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + duration + .03);
}
function startMusic() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  audioCtx.resume();
  musicOn = true; soundText.textContent = "Musik nyala";
  soundBtn.innerHTML = '♫ <span id="soundText">Musik nyala</span>';
  clearInterval(melodyTimer);
  playNote(melody[noteIndex++ % melody.length]);
  melodyTimer = setInterval(() => playNote(melody[noteIndex++ % melody.length]), 520);
}
function stopMusic() {
  musicOn = false; clearInterval(melodyTimer); soundText.textContent = "Musik mati";
  soundBtn.innerHTML = '♫ <span id="soundText">Musik mati</span>';
}
soundBtn.addEventListener("click", () => musicOn ? stopMusic() : startMusic());

function showPanel(id) {
  panels.forEach(p => p.classList.toggle("active", p.id === id));
}
function renderQuestion() {
  const item = questions[current]; chosen = false;
  stepLabel.textContent = `A MOMENT TO BEGIN · 0${current+1} / 04`;
  questionEl.textContent = item.q; hintEl.textContent = item.hint;
  feedback.textContent = ""; nextBtn.hidden = true; answersEl.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer"; button.textContent = answer;
    button.addEventListener("click", () => {
      if (chosen) return;
      chosen = true;
      [...answersEl.children].forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");
      feedback.textContent = item.replies[index];
      nextBtn.hidden = false;
      nextBtn.textContent = current === questions.length - 1 ? "Lihat ucapan Natal →" : "Lanjutkan →";
    });
    answersEl.appendChild(button);
  });
}
startBtn.addEventListener("click", () => {
  if (!musicOn) startMusic();
  current = 0; renderQuestion(); showPanel("quiz");
});
nextBtn.addEventListener("click", () => {
  if (!chosen) return;
  if (current < questions.length - 1) { current++; renderQuestion(); }
  else showPanel("reveal");
});
document.getElementById("againBtn").addEventListener("click", () => {
  current = 0; renderQuestion(); showPanel("intro");
});
document.getElementById("shareBtn").addEventListener("click", async () => {
  const shareData = { title:"Merry Christmas!", text:"Ada kejutan Natal kecil untukmu 🎄 Buka di sini: ", url:location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else { await navigator.clipboard.writeText(shareData.text + shareData.url); alert("Link ucapan berhasil disalin!"); }
  } catch (err) { /* User may close the share sheet. */ }
});

// Decorative snowfall
const snow = document.querySelector(".snow");
for (let i=0; i<38; i++) {
  const flake = document.createElement("span");
  flake.className = "flake"; flake.textContent = Math.random() > .5 ? "•" : "❄";
  flake.style.left = Math.random()*100 + "%";
  flake.style.fontSize = (7 + Math.random()*10) + "px";
  flake.style.animationDuration = (7 + Math.random()*12) + "s";
  flake.style.animationDelay = (-Math.random()*18) + "s";
  snow.appendChild(flake);
}
