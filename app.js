(() => {
  const P = window.PROFILE, list = window.PROJECTS;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  $("#role").textContent = P.role;
  $("#tagline").textContent = P.tagline;
  $("#location").textContent = P.location;
  $("#open").textContent = P.openTo;
  $("#github").href = P.github;
  $("#linkedin").href = $("#linkedin-hero").href = P.linkedin;
  $("#wa").href = $("#wa-float").href = $("#wa-hero").href = P.whatsapp;
  $("#phone").textContent = P.phone;
  $(".brand").title = P.fullName;
  $("#year").textContent = new Date().getFullYear();

  $("#stats").innerHTML = window.HIGHLIGHTS.map((h) => `<li><b>${esc(h.value)}</b><span>${esc(h.label)}</span></li>`).join("");
  $("#about").innerHTML = window.ABOUT.map((t) => `<p>${esc(t)}</p>`).join("");

  $("#experience").innerHTML = window.EXPERIENCE.map((e) => `<li><b>${esc(e.role)}</b><span class="co">${esc(e.company)} · ${esc(e.type)}</span><span>${esc(e.period)}</span>${e.bullets.length ? `<ul class="bl">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}</li>`).join("");

  const bar = (s) => `<span class="tag-chip">${esc(s.name)}</span>`;
  $("#main-skills").innerHTML = window.SKILLS.main.map((s) => `<span class="tag-chip main">${esc(s.name)}</span>`).join("");
  $("#skill-groups").innerHTML = window.SKILLS.groups.map((g) => `<div class="skill-group"><h4 class="sub">${esc(g.title)}</h4><div class="chips">${g.items.map(bar).join("")}</div></div>`).join("");
  $("#languages").innerHTML = "<b>Idiomas:</b> " + window.SKILLS.languages.map((l) => `${esc(l.name)} (${esc(l.note)})`).join(" · ");

  $("#education").innerHTML = window.EDUCATION.map((e) => `<li><b>${esc(e.title)}</b><span class="co">${esc(e.place)}</span><span>${esc(e.period)}${e.note ? " · " + esc(e.note) : ""}</span><em class="${e.status === "Concluído" ? "done" : ""}">${esc(e.status)}</em>${e.img ? `<button class="diploma" data-zoom="${esc(e.img)}">Ver diploma</button>` : ""}</li>`).join("");
  $("#certs").innerHTML = window.CERTIFICATIONS.map((c) => `<li>${c.img ? `<img class="cert-img" loading="lazy" data-zoom="${esc(c.img)}" src="${esc(c.img)}" alt="Certificado ${esc(c.title)}">` : ""}<div><b>${esc(c.title)}</b><span>${esc(c.issuer)}</span><span>${esc([c.date, c.hours].filter(Boolean).join(" · "))}</span></div></li>`).join("");

  const win = (title, body, theme = "") =>
    `<figure class="shot mockshot"><div class="mock ${theme}"><div class="bar"><i></i><i></i><i></i></div><div class="body">${body}</div></div><figcaption>${esc(title)} · ilustração com dados fictícios</figcaption></figure>`;
  const table = (head, rows) =>
    `<table><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const kpis = (a) => `<div class="kpis">${a.map(([n, l]) => `<div><b>${n}</b>${l}</div>`).join("")}</div>`;
  const pill = (t, c) => `<span class="pill ${c}">${t}</span>`;
  const bars = (a) => a.map(([l, v]) => `<div class="bar-row"><span>${l}</span><div><i style="width:${v}%"></i></div><b>${v}</b></div>`).join("");

  const mocks = {
    olimpios: [
      win("Agendamento do cliente", `<b>Escolha o barbeiro e o horário</b>
        <div class="field">Barbeiro: <em>Qualquer disponível</em></div>
        <div class="field">Data: <em>sábado, 10/10</em></div>
        <div class="slots"><div>09:00</div><div class="on">10:00</div><div>11:00</div><div class="on">14:00</div><div>15:00</div><div>16:00</div></div>
        <div class="btn-fake">Confirmar agendamento</div><p class="note">Não trabalhamos aos domingos.</p>`, "dark"),
      win("Painel da barbearia · Agenda", table(["Horário", "Cliente", "Serviço", "Barbeiro", "Origem"], [
        ["09:00", "Cliente A", "Corte", "Barbeiro 1", pill("Cliente", "info")],
        ["10:00", "Cliente B", "Corte + barba", "Barbeiro 2", pill("Barbearia", "gold")],
        ["11:30", "Cliente C", "Barba", "Barbeiro 1", pill("Cliente", "info")],
        ["14:00", "Cliente D", "Corte", "Barbeiro 2", pill("Cliente", "info")]]), "dark"),
      win("Relatórios e dashboards", kpis([["142", "atendimentos no mês"], ["3", "barbeiros"], ["68%", "via cliente"]]) +
        bars([["Corte", 82], ["Barba", 54], ["Corte + barba", 67], ["Sobrancelha", 21]]), "dark"),
      win("Horários de atendimento", table(["Dia", "Início", "Fim", "Intervalo"], [
        ["Segunda", "09:00", "19:00", "30 min"], ["Terça", "09:00", "19:00", "30 min"], ["Sábado", "08:00", "17:00", "30 min"], ["Domingo", "—", "—", pill("Fechado", "warn")]]), "dark"),
    ],
    cnsi: [
      win("Painel de produção e estoque", kpis([["128", "peças em estoque"], ["14", "reservadas"], ["6", "pedidos abertos"]]) +
        table(["Peça", "Lote", "Peso", "Status"], [
          ["P-0231", "L-18", "12,4 kg", pill("Estoque", "ok")], ["P-0232", "L-18", "11,9 kg", pill("Reservada", "gold")], ["P-0233", "L-19", "13,1 kg", pill("Pedido", "info")]])),
      win("Lotes e pesagens", table(["Lote", "Peças", "Peso total", "Data"], [
        ["L-18", "24", "296,5 kg", "08/10"], ["L-19", "30", "381,2 kg", "09/10"], ["L-20", "18", "224,0 kg", "10/10"]]) +
        `<div class="field" style="margin-top:10px">Repesagem registrada: <em>P-0232 · 11,9 kg → 11,8 kg</em></div>`),
      win("Clientes e pedidos", table(["Pedido", "Cliente", "Itens", "Status"], [
        ["#1042", "Cliente A", "8", pill("Em separação", "gold")], ["#1043", "Cliente B", "12", pill("Finalizado", "ok")], ["#1044", "Cliente C", "5", pill("Cancelado", "warn")]]) +
        `<div class="btn-fake" style="margin-top:10px">Imprimir pedido</div>`),
      win("Etiquetas", `<div class="label"><b>PEÇA P-0233</b><span>Lote L-19 · 13,1 kg</span><div class="barcode"></div><small>Pedido #1042 · Cliente A</small></div>
        <div class="label"><b>PEÇA P-0234</b><span>Lote L-19 · 12,7 kg</span><div class="barcode"></div><small>Pedido #1042 · Cliente A</small></div>`),
    ],
    inv: [
      win("Itens em estoque", table(["Código", "Item", "Qtd", "Local"], [
        ["A-001", "Parafuso M8", "1.240", "Prateleira 2"], ["B-014", "Luva nitrílica", "86", "Armário 1"], ["C-203", "Disco de corte", pill("5 · baixo", "warn"), "Prateleira 4"]])),
      win("Entrada e baixa de estoque", `<b>Registrar movimentação</b>
        <div class="field">Item: <em>Disco de corte</em></div><div class="field">Tipo: <em>Baixa</em> · Quantidade: <em>2</em></div>
        <div class="btn-fake">Confirmar baixa</div><p class="note">Registrada no histórico com data e usuário.</p>`),
      win("Histórico de movimentações", table(["Item", "Tipo", "Qtd", "Usuário", "Data"], [
        ["Parafuso M8", pill("Entrada", "ok"), "200", "admin", "10/10"], ["Luva nitrílica", pill("Baixa", "gold"), "12", "user1", "10/10"], ["Disco de corte", pill("Baixa", "gold"), "5", "user1", "09/10"]]) +
        `<div class="exports"><span>Exportar PDF</span><span>Exportar Excel</span></div>`),
      win("Gerenciar usuários", table(["Usuário", "Perfil", "Ações"], [
        ["admin", pill("Admin", "info"), "Redefinir senha"], ["user1", pill("Usuário", "ok"), "Redefinir senha"], ["user2", pill("Usuário", "ok"), "Remover"]])),
    ],
    jlima: [
      win("Método de trabalho", `<b>Software criado do zero, conforme a tua empresa</b>
        <div class="field">1 · Acompanhar a rotina da empresa</div>
        <div class="field">2 · Demonstração para validar com a equipe</div>
        <div class="field">3 · Versão final com ajustes e suporte</div>
        <div class="btn-fake">Pedir demonstração sem compromisso</div>`, "dark"),
      win("O que a JLima constrói", table(["Frente", "Exemplo"], [
        ["Gestão interna", "Estoque, pedidos e ordens de serviço"],
        ["Automação", "Tarefas repetitivas fora da planilha"],
        ["Dashboards", "Indicadores para decidir sem retrabalho"]]) +
        `<p class="note">Integra ao sistema atual ou é um sistema completo.</p>`, "dark"),
    ],
    immortal: [
      win("Setagem e lines", table(["Membro", "Setagem", "Line"], [
        ["Membro A", pill("Nome | ID ok", "ok"), "PRIV"],
        ["Membro B", pill("Nome | ID ok", "ok"), "EQP BALA"],
        ["Membro C", pill("Duplicado recusado", "warn"), "—"]]), "dark"),
      win("Painel web de configuração", `<b>Configurações por funcionalidade</b>
        <div class="field">Categoria das salas de farm: <em>selecionável</em></div>
        <div class="field">Avisos no PV: <em>somente opt-in</em></div>
        <div class="field">Cargos de staff: <em>separados por função</em></div>
        <div class="btn-fake">Salvar configurações</div>`, "dark"),
    ],
    limatech: [
      win("Vitrine da loja", `<b>Eletrônicos e produtos gamer</b>
        <div class="field">Buscar produto…</div>
        <div class="slots"><div>Teclados</div><div class="on">Mouses</div><div>Áudio</div><div>Setup</div><div>Periféricos</div><div>Promoções</div></div>
        <p class="note">Busca e categorias para achar rápido pelo celular.</p>`),
      win("Checkout pelo WhatsApp", `<b>Resumo do pedido</b>
        <div class="field">Itens e endereço: <em>preenchidos no checkout</em></div>
        <div class="field">Pagamento no Pix: <em>5% de desconto</em></div>
        <div class="btn-fake">Enviar pedido no WhatsApp</div>`),
    ],
    iacode: [
      win("IACode no VS Code", `<b>Extensão de auxílio ao desenvolvimento</b>
        <div class="field">Apps e sites, direto dentro do editor</div>
        <div class="field">Gratuita · código público no GitHub</div>
        <div class="field">TypeScript · VS Code Extension API</div>`, "dark"),
    ],
    mousedpi: [
      win("Monitor de DPI", kpis([["1600", "DPI estimado do mouse"], ["1,50x", "ajuste fino no Windows"], ["2400", "sensibilidade efetiva"]]) +
        `<div class="field">Calibração guiada: arrastar 2,54 cm no mousepad</div>
         <div class="field">Atalhos globais para subir, descer ou zerar o ajuste</div>`, "dark"),
    ],
    vagas: [
      win("Vagas ranqueadas pelo perfil", table(["Vaga", "Aderência", "Currículo"], [
        ["Analista de Dados Jr", pill("Alta", "ok"), "Dados"],
        ["Desenvolvedor Jr", pill("Média", "gold"), "Desenvolvedor"],
        ["Suporte de TI", pill("Média", "gold"), "Suporte TI"]]) +
        `<p class="note">Ranking por correspondência com as habilidades do currículo.</p>`),
      win("Preferências de busca", `<b>Área, modalidade e localização</b>
        <div class="field">Modalidade: <em>remoto ou presencial na região</em></div>
        <div class="field">Currículos por conta, com habilidades detectadas</div>
        <div class="btn-fake">Ver vagas ordenadas</div>`),
    ],
    contab: [
      win("Fechamento mensal", table(["Categoria", "Tipo", "Situação"], [
        ["Moradia", pill("Despesa", "gold"), "Lançada"],
        ["Trabalho", pill("Receita", "ok"), "Lançada"],
        ["Transporte", pill("Despesa", "gold"), "Lançada"]]) +
        `<p class="note">Resumo do mês e histórico por período.</p>`),
      win("Sincronização em nuvem", `<b>Dados acompanham o usuário</b>
        <div class="field">Conta com login e dados isolados por usuário</div>
        <div class="field">Funciona também com dados locais, sem nuvem</div>
        <div class="btn-fake">Abrir o Contabtech</div>`),
    ],
  };

  const mediaHtml = (m) => {
    if (m.type === "video") return `<figure class="shot"><video controls preload="metadata" playsinline src="${esc(m.src)}"></video><figcaption>${esc(m.caption || "")}</figcaption></figure>`;
    if (m.type === "youtube") return `<figure class="shot"><iframe class="yt" loading="lazy" allowfullscreen src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.src)}" title="${esc(m.caption || "Vídeo")}"></iframe><figcaption>${esc(m.caption || "")}</figcaption></figure>`;
    return `<figure class="shot" data-zoom="${esc(m.src)}"><img loading="lazy" src="${esc(m.src)}" alt="${esc(m.caption || "")}"><figcaption>${esc(m.caption || "")}</figcaption></figure>`;
  };

  const gallery = (p) => {
    const vids = p.media.filter((m) => m.type !== "image");
    const imgs = p.media.filter((m) => m.type === "image");
    const m = mocks[p.mock] || [];
    const [first, ...rest] = imgs;
    return vids.map(mediaHtml).join("") + (first ? mediaHtml(first) : "") +
      (rest.length ? `<div class="thumbs">${rest.map(mediaHtml).join("")}</div>` : "") +
      (m.length ? `<div class="mocks">${m.join("")}</div>` : "");
  };

  const render = (cat) => {
    const items = list.filter((p) => cat === "Todos" || p.category === cat);
    $("#projects").innerHTML = items.map((p, i) => `
      <article class="project ${i % 2 ? "alt" : ""}" id="${esc(p.id)}">
        <div>
          <span class="kind">${esc(p.kind)}</span>
          <h3>${p.logo ? `<img src="${esc(p.logo)}" alt="">` : ""}${esc(p.title)}</h3>
          <p class="summary">${esc(p.summary)}</p>
          ${p.role ? `<p class="myrole"><b>Meu papel:</b> ${esc(p.role)}</p>` : ""}
          <h4>Benefícios</h4>
          <ul class="benefits">${p.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          <h4>Funcionalidades</h4>
          <ul class="benefits plain">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          <div class="tags">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
          ${p.link ? `<a class="btn primary" href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label)}</a>` : ""}
        </div>
        <div class="gallery">${gallery(p)}</div>
      </article>`).join("");
  };

  const cats = ["Todos", ...new Set(list.map((p) => p.category))];
  const filters = $("#filters");
  filters.innerHTML = cats.map((c, i) => `<button class="chip" role="tab" data-cat="${esc(c)}" aria-selected="${i === 0}">${esc(c)} <span class="count">${c === "Todos" ? list.length : list.filter((p) => p.category === c).length}</span></button>`).join("");
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    filters.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-selected", x === b));
    render(b.dataset.cat);
  });
  render("Todos");

  const lb = $("#lightbox"), body = $("#lb-body");
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (z) { body.innerHTML = `<img alt="" src="${esc(z.dataset.zoom)}">`; lb.hidden = false; }
    else if (!lb.hidden && !e.target.closest("#lb-body img")) lb.hidden = true;
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });
})();
