// Cabeçalho e rodapé compartilhados por todas as páginas
(function(){
  const paginas=[["inicio","index.html","Início"],["historia","historia.html","Nossa História"],["inscricao","inscricao.html","Inscrição"],["sobre","sobre.html","Sobre"],["contato","contato.html","Contato"]];
  const atual=document.body.dataset.page;
  const flags='<div class="flags" aria-hidden="true"></div>';
  document.body.insertAdjacentHTML("afterbegin",flags+
   `<header><nav><a class="logo" href="index.html">Mulekada</a><div class="links">`+
   paginas.map(([id,url,nome])=>`<a href="${url}"${id===atual?' class="on"':''}>${nome}</a>`).join("")+
   `</div></nav></header>`);
  document.body.insertAdjacentHTML("beforeend",
   `<footer>© ${new Date().getFullYear()} Mulekada 2026 · Todos os direitos reservados.</footer>`+flags);
})();
