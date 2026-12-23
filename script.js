const $=id=>document.getElementById(id);
const screens=["home","quiz","final"].map($);
$("year").textContent=new Date().getFullYear();
let guestName="Teman";
function showScreen(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});}

const questions=[
{q:"Apa hal yang paling kamu sukai dari Natal?",hint:"Pilih jawaban yang paling cocok denganmu.",a:["Kebersamaan dengan keluarga ❤️","Lampu dan dekorasi yang indah ✨","Makanan dan kue Natal 🍪"],r:["Momen bersama orang tersayang memang paling berharga.","Suasana yang hangat membuat Natal terasa istimewa.","Semoga meja Natalmu penuh hidangan enak!"]},
{q:"Kalau bisa menerima satu hadiah Natal, apa pilihanmu?",hint:"Tidak ada jawaban yang salah.",a:["Hadiah kejutan 🎁","Kesehatan dan kebahagiaan","Waktu bersama orang tersayang"],r:["Kejutan kecil bisa membuat hari jadi luar biasa.","Semoga kesehatan dan kebahagiaan selalu menyertaimu.","Itu hadiah yang tidak ternilai."]},
{q:"Tebak-tebakan Natal: hadiah terbaik itu...",hint:"Pilih jawabanmu. Ini pertanyaan jebakan kecil!",a:["Yang paling mahal","Kasih, damai, dan perhatian","Yang bungkusnya paling besar 😄"],r:["Boleh juga, siapa yang tidak suka hadiah?","Benar! Makna Natal jauh lebih besar dari sebuah hadiah.","Hahaha, yang penting isinya menyenangkan!"]},
{q:"Satu pertanyaan terakhir: siap menerima ucapan Natal?",hint:"Setelah ini ada pesan kecil khusus untukmu.",a:["Siap! ❤️","Tentu saja!","Buka sekarang! 🎄"],r:["Semoga pesan ini membuatmu tersenyum.","Dengan senang hati. Ini dia!","Kejutannya sudah menunggu!"]}
];
let current=0,chosen=false;
function renderQuestion(){
 const q=questions[current];chosen=false;
 $("progress").textContent=`A LITTLE CHRISTMAS GAME · 0${current+1} / 04`;
 $("question").textContent=q.q;$("hint").textContent=q.hint;$("feedback").textContent="";$("nextBtn").hidden=true;$("answers").innerHTML="";
 q.a.forEach((a,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=a;b.addEventListener("click",()=>{if(chosen)return;chosen=true;[...$("answers").children].forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("feedback").textContent=q.r[i];$("nextBtn").hidden=false;$("nextBtn").innerHTML=current===3?"Lihat ucapan Natal →":"Lanjutkan →";});$("answers").appendChild(b);});
}
$("nameForm").addEventListener("submit",e=>{
 e.preventDefault();
 const value=$("guestName").value.trim();
 if(!value){$("guestName").focus();return;}
 guestName=value.slice(0,32);
 $("guestGreeting").textContent=guestName.toLocaleUpperCase("id-ID");
 $("finalName").textContent=guestName;
 if(!musicOn)startMusic();
 current=0;renderQuestion();showScreen("quiz");
});
$("nextBtn").addEventListener("click",()=>{if(!chosen)return;if(current<3){current++;renderQuestion();}else showScreen("final");});
$("againBtn").addEventListener("click",()=>{$("guestName").value="";showScreen("home");$("guestName").focus();});
$("shareBtn").addEventListener("click",async()=>{
 const shareText=`Merry Christmas, ${guestName}! 🎄 Ada kejutan Natal untukmu.`;
 try{if(navigator.share)await navigator.share({title:"Merry Christmas",text:shareText,url:location.href});else{await navigator.clipboard.writeText(`${shareText} ${location.href}`);alert("Link berhasil disalin!");}}catch(e){}
});

// Musik instrumental pendek original melalui Web Audio. Browser mulai audio selepas klik pengguna.
let audio=null,musicOn=false,timer=null,note=0;
const melody=[659.25,783.99,880,783.99,698.46,587.33,659.25,523.25,587.33,659.25,783.99,659.25,523.25,587.33,659.25,587.33];
function playNote(freq){if(!audio||!musicOn)return;const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.type="sine";o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.48);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.5);}
async function startMusic(){try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();await audio.resume();musicOn=true;$("musicLabel").textContent="Matikan musik";clearInterval(timer);playNote(melody[note++%melody.length]);timer=setInterval(()=>playNote(melody[note++%melody.length]),520);}catch(e){$("musicLabel").textContent="Audio tidak tersedia";}}
function stopMusic(){musicOn=false;clearInterval(timer);$("musicLabel").textContent="Putar musik";}
$("musicBtn").addEventListener("click",()=>musicOn?stopMusic():startMusic());

// Salju dekoratif
const snow=document.querySelector(".snow");
for(let i=0;i<52;i++){const f=document.createElement("span");f.className="flake";f.textContent=Math.random()>.5?"❄":"·";f.style.left=Math.random()*100+"%";f.style.fontSize=(7+Math.random()*12)+"px";f.style.animationDuration=(8+Math.random()*15)+"s";f.style.animationDelay=(-Math.random()*22)+"s";snow.appendChild(f);}
