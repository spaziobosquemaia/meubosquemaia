(() => {
  const D = window.SITE_DATA;
  const $ = (s) => document.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (href) => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";
  const btn = (l, cls = "") => l.href
    ? `<a class="btn ${cls}" href="${esc(/^(https?:|mailto:|tel:)/.test(l.href) ? l.href : encodeURI(l.href))}" target="_blank" rel="noopener">${esc(l.label)}</a>`
    : `<span class="btn off">${esc(l.label)} (em breve)</span>`;
  const icones = { whatsapp: "💬", telefone: "📞", email: "✉️", site: "🌐", endereco: "📍", pessoa: "👤" };

  const paginas = {
    inicio: () => `
      <h2>Avisos fixos</h2>
      <div class="grid">${D.avisos.map(a => `
        <div class="card aviso"><div class="ico">${a.icone}</div><h3>${esc(a.titulo)}</h3>
        <p class="sub">${esc(a.texto)}</p>${a.link ? `<a href="${a.link}">Saiba mais →</a>` : ""}</div>`).join("")}</div>

      <h2>Contatos</h2>
      <div class="grid">${D.contatos.map(c => `
        <div class="card"><h3>${esc(c.titulo)}</h3><p class="sub">${esc(c.nome)}</p>
        ${c.itens.map(i => `<div class="contato-item">${icones[i.tipo] || "•"} ${i.href ? `<a href="${esc(i.href)}"${ext(i.href)}>${esc(i.label)}</a>` : esc(i.label)}</div>`).join("")}
        </div>`).join("")}</div>

      <h2>Aplicativos do condomínio</h2>
      <div class="grid">${D.apps.map(a => `
        <div class="card"><h3>📱 ${esc(a.nome)}</h3><ul>${a.usos.map(u => `<li>${esc(u)}</li>`).join("")}</ul>
        ${(a.links || []).map(l => btn(l, "sec")).join("")}</div>`).join("")}</div>

      <h2>Grupos de WhatsApp</h2>
      <div>${D.grupos.map(g => btn(g)).join("")}</div>`,

    regras: () => `<h2>Regras e normas</h2>${D.regras.map((r, i) => `
      <details ${i === 0 ? "open" : ""}><summary>${esc(r.titulo)}</summary>${r.conteudo.map(p => `<p>${esc(p)}</p>`).join("")}
      ${r.doc ? btn({ label: "Documento completo", href: r.doc }, "sec") : ""}</details>`).join("")}`,

    documentos: () => [...new Set(D.documentos.map(d => d.categoria))].map(cat => `
      <h2>${esc(cat)}</h2>
      <div class="grid">${D.documentos.filter(d => d.categoria === cat).map(d => `
        <div class="card doc"><h3>📄 ${esc(d.titulo)}</h3>${btn({ label: "Abrir PDF", href: d.href })}</div>`).join("")}</div>`).join(""),

    duvidas: () => `<h2>Dúvidas frequentes</h2>${D.faq.map(f => `
      <details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p>
      ${f.video ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(f.video)}" title="${esc(f.p)}" loading="lazy" allowfullscreen
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"></iframe></div>` : ""}</details>`).join("")}`,

    servicos: () => `<h2>Serviços de moradores</h2>
      <div class="grid">${D.servicos.map(s => `
        <div class="card servico">${s.imagem ? `<img src="${esc(s.imagem)}" alt="${esc(s.nome)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}
        <h3>${esc(s.nome)}</h3><p class="sub">${esc(s.desc)}</p>${s.links.map(l => btn(l, "sec")).join("")}</div>`).join("")}</div>
      <p class="sub">Quer divulgar seu serviço aqui? Fale com a administração do grupo.</p>
      <h2>Fale com moradores</h2>
      <div>${D.moradores.map(m => btn({ label: "💬 " + m.nome, href: "https://wa.me/" + m.fone })).join("")}</div>`,

    formularios: () => `<h2>Formulários</h2>
      <div class="grid">${D.formularios.map(f => `<div class="card"><h3>${f.icone || "📝"} ${esc(f.label)}</h3>${f.desc ? `<p class="sub">${esc(f.desc)}</p>` : ""}${btn({ label: "Preencher", href: f.href })}</div>`).join("")}</div>`
  };

  // Índice de busca
  const indice = [];
  const add = (pag, titulo, texto) => indice.push({ pag, titulo, texto: (titulo + " " + texto).toLowerCase() });
  D.avisos.forEach(a => add("inicio", a.titulo, a.texto));
  D.contatos.forEach(c => add("inicio", c.titulo, c.nome + " " + c.itens.map(i => i.label).join(" ")));
  D.apps.forEach(a => add("inicio", a.nome, a.usos.join(" ")));
  D.regras.forEach(r => add("regras", r.titulo, r.conteudo.join(" ")));
  D.documentos.forEach(d => add("documentos", d.titulo, d.categoria));
  D.faq.forEach(f => add("duvidas", f.p, f.r));
  D.servicos.forEach(s => add("servicos", s.nome, s.desc));
  D.formularios.forEach(f => add("formularios", f.label, f.desc || ""));
  const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const busca = $("#busca"), res = $("#resultados");
  busca.addEventListener("input", () => {
    const q = norm(busca.value.trim().toLowerCase());
    if (q.length < 2) { res.hidden = true; return; }
    const hits = indice.filter(i => norm(i.texto).includes(q)).slice(0, 8);
    res.hidden = false;
    res.innerHTML = hits.length
      ? hits.map(h => `<a href="#${h.pag}">${esc(h.titulo)}<small>${h.pag}</small></a>`).join("")
      : `<div style="padding:10px">Nada encontrado.</div>`;
  });
  res.addEventListener("click", () => { res.hidden = true; busca.value = ""; });

  // Roteamento por hash
  const nav = $("#nav"), menuBtn = $(".menu-btn");
  function render() {
    const pag = location.hash.slice(1) || "inicio";
    $("#conteudo").innerHTML = (paginas[pag] || paginas.inicio)();
    nav.querySelectorAll("a").forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === "#" + pag));
    nav.classList.remove("aberto");
    window.scrollTo({ top: 0 });
  }
  menuBtn.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", aberto);
  });
  window.addEventListener("hashchange", render);

  // ---- Prestadores vindos da planilha do Google ----
  function parseCSV(txt) {
    const rows = []; let row = [], cur = "", q = false;
    for (let i = 0; i < txt.length; i++) {
      const c = txt[i];
      if (q) { if (c === '"' && txt[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(cur); cur = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && txt[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
      else cur += c;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  // Converte link de compartilhamento do Google Drive em imagem exibível
  function imgURL(u = "") {
    u = u.trim();
    const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]+)/);
    return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w800` : u;
  }
  async function carregarServicos() {
    if (!D.planilhaServicos) return;
    try {
      const r = await fetch(D.planilhaServicos, { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      const [cab, ...linhas] = parseCSV(await r.text());
      const col = (n) => cab.findIndex(h => h.trim().toLowerCase() === n);
      const C = { ativo: col("ativo"), nome: col("nome"), desc: col("descricao"), img: col("imagem") };
      const lista = linhas
        .filter(l => l[C.nome] && /^(sim|s|x|true)$/i.test((l[C.ativo] || "").trim()))
        .map(l => {
          const links = [];
          for (let k = 1; k <= 5; k++) {
            const ln = col(`link${k}_nome`), lu = col(`link${k}_url`);
            if (lu >= 0 && l[lu]) links.push({ label: l[ln] || "Link", href: l[lu].trim() });
          }
          return { nome: l[C.nome], desc: l[C.desc] || "", imagem: imgURL(l[C.img]), links };
        });
      if (lista.length) {
        D.servicos = lista;
        lista.forEach(s => add("servicos", s.nome, s.desc));
        if ((location.hash.slice(1) || "inicio") === "servicos") render();
      }
    } catch (e) { console.warn("Planilha de serviços indisponível, usando lista local.", e); }
  }

  $("#nome-site").textContent = D.nome;
  $("#endereco").textContent = D.endereco;
  $("#ano").textContent = new Date().getFullYear();
  render();
  carregarServicos();
})();
