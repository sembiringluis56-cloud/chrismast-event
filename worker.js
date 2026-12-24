// Cloudflare Worker: receives the reply and creates a private GitHub issue.
export default {
 async fetch(request, env) {
  const cors = {"Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
  if (request.method === "OPTIONS") return new Response(null,{headers:cors});
  if (request.method !== "POST") return new Response("Method not allowed",{status:405,headers:cors});
  try {
   const d = await request.json();
   if (!d.name || !d.message || d.message.length > 1500) return new Response("Invalid message",{status:400,headers:cors});
   const body = [
    "Pesan Natal baru diterima melalui website.",
    "",
    `Nama: ${String(d.name).slice(0,40)}`,
    `Kategori: ${String(d.audience || "Tidak dipilih")}`,
    `Waktu: ${String(d.createdAt || new Date().toISOString())}`,
    "",
    "Jawaban:",
    ...(Array.isArray(d.answers) ? d.answers.map((a,i)=>`${i+1}. ${String(a).slice(0,180)}`) : []),
    "",
    "Pesan balasan:",
    String(d.message).slice(0,1500)
   ].join("\n");
   const gh = await fetch(`https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/issues`, {
    method:"POST",
    headers:{Authorization:`Bearer ${env.GITHUB_TOKEN}`,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"Christmas-Reply-Worker"},
    body:JSON.stringify({title:`Pesan Natal — ${String(d.name).slice(0,40)}`,body,labels:["christmas-reply"]})
   });
   if(!gh.ok) return new Response("Could not save message",{status:502,headers:cors});
   return Response.json({ok:true},{headers:cors});
  } catch(e) { return new Response("Bad request",{status:400,headers:cors}); }
 }
};