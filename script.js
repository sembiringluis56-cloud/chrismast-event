const $ = (id) => document.getElementById(id);
const panels = ["home","quiz","final"].map($);
const params = new URLSearchParams(location.search);
const recipient = (params.get("to") || "").trim().slice(0,45);
$("recipientLine").textContent = recipient ? `A SPECIAL WISH FOR ${recipient.toLocaleUpperCase("id-ID")}` : "";
$("toLine").textContent = recipient ? `Untuk ${recipient}, dengan hangat ❤️` : "Untukmu, dengan hangat ❤️";
$("year").textContent = new Date().getFullYear();

function showPanel(id){panels.forEach(p=>p.classList.toggle("active",p.id===id));window.scrollTo({top:0,behavior:"smooth"});}

const questions = [
 {q:"Apa hal yang paling kamu sukai dari Natal?",hint:"Pilih jawaban yang paling cocok denganmu.",a:["Kebersamaan dengan keluarga ❤️","Lampu dan dekorasi yang indah ✨","Makanan dan kue Natal 🍪"],r:["Momen bersama orang tersayang memang paling berharga.","Suasana yang hangat membuat Natal terasa istimewa.","Wah, semoga meja Natalmu penuh hidangan enak!"]},
 {q:"Kalau bisa menerima satu hadiah Natal, apa pilihanmu?",hint:"Tidak ada jawaban yang salah.",a:["Kejutan yang tidak terduga 🎁","Kesehatan dan kebahagiaan","Waktu lebih banyak bersama orang tersayang"],r:["Kejutan kecil bisa membuat hari jadi luar biasa.","Doa terbaik. Semoga kesehatan dan bahagia selalu menyertaimu.","Itu hadiah yang tidak bisa dibeli."]},
 {q:"Tebak-tebakan Natal: hadiah terbaik itu...",hint:"Pilih jawabanmu. Ini pertanyaan jebakan kecil!",a:["Yang paling mahal","Kasih, damai, dan perhatian","Yang dibungkus paling besar 😄"],r:["Boleh juga, siapa yang tidak suka hadiah?","Benar! Makna Natal jauh lebih besar dari sebuah hadiah.","Hahaha, yang penting isinya menyenangkan!"]},
 {q:"Satu pertanyaan terakhir: siap menerima ucapan Natal?",hint:"Setelah ini ada pesan kecil khusus untukmu.",a:["Siap! ❤️","Tentu saja!","Buka sekarang! 🎄"],r:["Semoga pesan ini membuatmu tersenyum.","Dengan senang hati. Ini dia!","Kejutannya sudah menunggu!"]}
];
let current=0,chosen=false;
function renderQuestion(){
 const q=questions[current];chosen=false;
 $("progress").textContent=`A LITTLE CHRISTMAS GAME · 0${current+1} / 04`;
 $("question").textContent=q.q;$("hint").textContent=q.hint;
 $("feedback").textContent="";$("nextBtn").hidden=true;$("answers").innerHTML="";
 q.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=answer;b.addEventListener("click",()=>{
  if(chosen)return;chosen=true;[...$("answers").children].forEach(x=>x.classList.remove("selected"));b.classList.add("selected");
  $("feedback").textContent=q.r[i];$("nextBtn").hidden=false;$("nextBtn").innerHTML=current===3?"Lihat ucapan Natal <span>→</span>":"Lanjutkan <span>→</span>";
 });$("answers").appendChild(b);});
}
$("openBtn").addEventListener("click",()=>{if(!musicOn)startMusic();current=0;renderQuestion();showPanel("quiz");});
$("nextBtn").addEventListener("click",()=>{if(!chosen)return;if(current<3){current++;renderQuestion();}else showPanel("final");});
$("againBtn").addEventListener("click",()=>{current=0;showPanel("home");});
$("shareBtn").addEventListener("click",async()=>{
 const url=location.href;const data={title:"Merry Christmas!",text:"Ada kejutan Natal kecil untukmu 🎄",url};
 try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(`${data.text} ${url}`);alert("Link ucapan berhasil disalin!");}}catch(e){}
});

// Original bell-like instrumental phrase synthesized in-browser; no external music file needed.
let audio=null,musicOn=false,timer=null,note=0;
const melody=[659.25,783.99,880,783.99,698.46,587.33,659.25,523.25,587.33,659.25,783.99,659.25,523.25,587.33,659.25,587.33];
function bell(freq){
 if(!audio||!musicOn)return;
 const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
 osc.type="sine";osc.frequency.setValueAtTime(freq,now);
 gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.055,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.48);
 osc.connect(gain);gain.connect(audio.destination);osc.start(now);osc.stop(now+.5);
}
async function startMusic(){
 try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();await audio.resume();musicOn=true;$("musicLabel").textContent="Matikan musik";$("musicBtn").classList.add("playing");clearInterval(timer);bell(melody[note++%melody.length]);timer=setInterval(()=>bell(melody[note++%melody.length]),520);}catch(e){$("musicLabel").textContent="Musik tidak tersedia";}
}
function stopMusic(){musicOn=false;clearInterval(timer);$("musicLabel").textContent="Putar musik";$("musicBtn").classList.remove("playing");}
$("musicBtn").addEventListener("click",()=>musicOn?stopMusic():startMusic());

// Snowfall overlay
const snow=document.querySelector(".snow");
for(let i=0;i<58;i++){const f=document.createElement("span");f.className="flake";f.textContent=Math.random()>.55?"❄":"·";f.style.left=Math.random()*100+"%";f.style.fontSize=(7+Math.random()*12)+"px";f.style.animationDuration=(8+Math.random()*15)+"s";f.style.animationDelay=(-Math.random()*22)+"s";snow.appendChild(f);}
