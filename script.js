const $=id=>document.getElementById(id);
const flows={
 parent:{kicker:"A LETTER FOR SOMEONE WE ADMIRE",title:"Apa hal dari keluarga yang paling kamu syukuri?",desc:"Pilih jawaban yang paling dekat dengan perasaanmu.",qs:[
 ["Kapan kamu paling merasa disayangi keluarga?",["Saat kami berkumpul dan bercerita","Saat mereka mendukung diam-diam","Saat ada yang mengingatkan dan menjaga","Dalam hal-hal kecil setiap hari"]],
 ["Apa yang ingin lebih sering kamu lakukan bersama orang tua?",["Menghabiskan waktu tanpa terburu-buru","Mengobrol lebih banyak","Makan bersama","Menciptakan kenangan baru"]],
 ["Doa apa yang paling ingin kamu panjatkan untuk keluarga?",["Kesehatan dan umur panjang","Kedamaian dan kebahagiaan","Selalu diberi kekuatan","Tetap saling menyayangi"]],
 ["Apa yang ingin kamu sampaikan tetapi mungkin jarang terucap?",["Terima kasih untuk semuanya","Maaf jika belum menjadi yang terbaik","Aku sayang kalian","Semoga kita selalu bersama"]]],
 sibling:{kicker:"A LETTER FOR MY FAVORITE LITTLE HUMAN",title:"Kalau Natal punya satu hal paling seru, apa itu?",desc:"Pilih yang paling kamu suka. Tidak ada jawaban salah!",qs:[
 ["Kalau boleh pilih hadiah Natal, kamu mau apa?",["Mainan atau barang favorit","Waktu main sepuasnya","Jalan-jalan seru","Kejutan apa saja!"]],
 ["Kegiatan Natal paling asyik menurutmu?",["Makan enak bareng keluarga","Main dan bercanda","Nonton film atau main game","Foto-foto lucu"]],
 ["Kalau tahun depan bisa punya satu kemampuan baru?",["Jago olahraga atau menari","Makin pintar di sekolah","Bisa membuat sesuatu yang keren","Berani mencoba hal baru"]],
 ["Apa yang mau kamu bilang ke pengirim pesan ini?",["Makasih sudah ingat aku!","Semoga kamu juga bahagia","Nanti kita seru-seruan lagi ya","Aku punya cerita lucu buatmu!"]]]}
};
let visitor="",type="",step=0,picks=[];
$("nameForm").addEventListener("submit",e=>{e.preventDefault();visitor=$("visitorName").value.trim();if(!visitor)return;$("welcome").classList.add("hidden");$("choose").classList.remove("hidden");$("choose").scrollIntoView({behavior:"smooth"})});
document.querySelectorAll(".audience").forEach(b=>b.addEventListener("click",()=>{type=b.dataset.type;step=0;picks=[];renderQuestion();$("choose").classList.add("hidden");$("quiz").classList.remove("hidden");$("quiz").scrollIntoView({behavior:"smooth"})}));
function renderQuestion(){let f=flows[type],q=f.qs[step];$("quizKicker").textContent=f.kicker;$("quizType").textContent=type==="parent"?"A QUIET MOMENT OF GRATITUDE":"LET'S HAVE SOME FUN";$("step").textContent=`0${step+1} / 04`;$("progressText").textContent=`${step+1} dari 4`;$("quizTitle").textContent=q[0];$("quizDesc").textContent=f.desc;$("answers").innerHTML="";q[1].forEach((a,i)=>{let b=document.createElement("button");b.type="button";b.className="answer"+(picks[step]===i?" selected":"");b.textContent=a;b.onclick=()=>{picks[step]=i;if(step<3){step++;renderQuestion()}else showGreeting()};$("answers").append(b)});$("prev").style.visibility=step===0?"hidden":"visible"}
$("prev").onclick=()=>{if(step>0){step--;renderQuestion()}else{$("quiz").classList.add("hidden");$("choose").classList.remove("hidden")}};
function showGreeting(){let p=picks.map((v,i)=>flows[type].qs[i][1][v]);$("greetName").textContent=visitor;
if(type==="parent"){$("greetTitle").innerHTML="For all the love<br>that feels like <em>home.</em>";$("greetMessage").textContent=`Natal adalah waktu yang baik untuk berhenti sejenak dan mengingat orang-orang yang membuat hidup terasa berarti. ${visitor}, semoga rumah selalu dipenuhi kesehatan, ketenangan, dan tawa. Terima kasih karena masih menyimpan rasa syukur untuk ${p[0].toLowerCase()}. Semoga harapanmu tentang keluarga—${p[2].toLowerCase()}—selalu menemukan jalannya. Dan untuk hal yang ingin kamu ucapkan: “${p[3]}.” Semoga kasih sayang selalu punya tempat untuk pulang.`}
else{$("greetTitle").innerHTML="A little more joy,<br>a little more <em>magic!</em>";$("greetMessage").textContent=`Hai ${visitor}! Semoga Natalmu penuh makanan enak, tawa, kejutan, dan hal-hal seru. Semoga kamu bisa menikmati ${p[1].toLowerCase()}, berani mencoba hal baru, dan tetap jadi dirimu yang hebat. Jangan lupa berbagi senyum dan membuat orang di sekitarmu ikut bahagia. Oh ya, semoga keinginanmu tentang ${p[0].toLowerCase()} bisa terwujud!`;}
$("quiz").classList.add("hidden");$("greeting").classList.remove("hidden");$("greeting").scrollIntoView({behavior:"smooth"})}
$("toReply").onclick=()=>{$("greeting").classList.add("hidden");$("reply").classList.remove("hidden");$("reply").scrollIntoView({behavior:"smooth"})};
$("replyMessage").addEventListener("input",()=>{$("charCount").textContent=`${$("replyMessage").value.length} / 1500`});
$("replyForm").addEventListener("submit",async e=>{e.preventDefault();let msg=$("replyMessage").value.trim();if(!msg)return;let payload={name:visitor,audience:type==="parent"?"Orang Tua":"Adik",answers:picks.map((v,i)=>flows[type].qs[i][1][v]),message:msg,createdAt:new Date().toISOString()};let endpoint=window.MESSAGE_API_URL||"";
if(!endpoint){$("sendStatus").textContent="Pengiriman belum diaktifkan. Pemilik website perlu memasang endpoint sesuai panduan SETUP.md.";return}
let btn=$("replyForm").querySelector("button");btn.disabled=true;btn.textContent="Mengirim...";
try{let res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});if(!res.ok)throw new Error("send failed");$("reply").classList.add("hidden");$("thanks").classList.remove("hidden");$("thanks").scrollIntoView({behavior:"smooth"})}
catch(err){$("sendStatus").textContent="Pesan belum terkirim. Periksa koneksi lalu coba lagi."}
finally{btn.disabled=false;btn.innerHTML='Kirim pesan <span>↗</span>'}});
$("again").onclick=()=>{type="";step=0;picks=[];$("thanks").classList.add("hidden");$("welcome").classList.remove("hidden");$("visitorName").value="";$("replyMessage").value="";$("charCount").textContent="0 / 1500";$("cover").scrollIntoView({behavior:"smooth"})};