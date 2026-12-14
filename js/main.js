const $=s=>document.querySelector(s);
const cores=["#d62828","#2a9d4a","#1d6fb8","#c77700"];

// Contagem regressiva (início)
if($("#count")){
  const tick=()=>{
    const now=new Date(); let t=new Date(now.getFullYear()+"-"+SAO_JOAO+"T00:00:00");
    if(t<now) t=new Date((now.getFullYear()+1)+"-"+SAO_JOAO+"T00:00:00");
    const d=t-now;
    $("#count").innerHTML=[["dias",Math.floor(d/864e5)],["horas",Math.floor(d/36e5)%24],["min",Math.floor(d/6e4)%60],["seg",Math.floor(d/1e3)%60]]
      .map(([l,v])=>`<div><b>${v}</b>${l}</div>`).join("");
  };
  tick(); setInterval(tick,1000);
}

// Linha do tempo (história)
if($("#timeline")){
  $("#timeline").innerHTML=ANOS.map(a=>`
  <article class="year">
   <div class="y">${a.ano}</div>
   <div class="card"><h3>${a.tema}</h3><p>${a.desc}</p>
    <div class="photos">${a.fotos.map((f,i)=>f
      ?`<div class="ph"><img src="${f}" alt="Foto ${i+1} do tema ${a.tema} (${a.ano})" loading="lazy"></div>`
      :`<div class="ph" style="background:${cores[(a.ano+i)%4]}">📷 Foto ${i+1}<br>${a.ano}</div>`).join("")}
    </div></div>
  </article>`).join("");
}

// Links dinâmicos (Instagram / WhatsApp)
document.querySelectorAll("[data-insta]").forEach(a=>a.href=INSTAGRAM);
document.querySelectorAll("[data-wa]").forEach(a=>a.href="https://wa.me/"+WHATSAPP);

// Inscrição -> WhatsApp
if($("#form")){
  $("#form").addEventListener("submit",e=>{
    e.preventDefault();
    const f=Object.fromEntries(new FormData(e.target));
    const msg=`Olá, Mulekada! Quero me inscrever. 🎉\n\nNome: ${f.nome}\nNascimento: ${f.nasc.split("-").reverse().join("/")}\nWhatsApp: ${f.tel}\nBairro: ${f.bairro}\nFunção: ${f.funcao}\nExperiência: ${f.exp}\nCamisa: ${f.tam}\n`+(f.resp?`Responsável: ${f.resp}\n`:"")+(f.obs?`Obs.: ${f.obs}\n`:"");
    const ok=$("#ok"); ok.style.display="block"; ok.textContent="Abrindo o WhatsApp…";
    window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(msg),"_blank","noopener");
  });
}
