/* rian.dev — interações do portfólio (JavaScript puro, sem dependências) */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isTyping = () => { const a = document.activeElement; return a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.isContentEditable); };

  const PROJECTS = {
    nova: { id: "nova", name: "Nova", c: "var(--nova)", tag: "assistente por voz com IA local · Python", alias: ["nova", "assistente"] },
    planilhas: { id: "minhas-planilhas", name: "Minhas Planilhas", c: "var(--plan)", tag: "app de finanças (PWA) · no ar", alias: ["planilhas", "minhas-planilhas", "minhas planilhas", "financas", "finanças"] },
    extreme: { id: "extreme-mx", name: "Extreme MX", c: "var(--mx)", tag: "jogo de motocross 3D · Godot", alias: ["extreme", "extreme-mx", "extreme mx", "mx", "jogo"] },
    aurora: { id: "aurora", name: "Aurora", c: "var(--aur)", tag: "personalizador do Windows 11 · C#", alias: ["aurora", "windows"] },
    resenha: { id: "resenha", name: "Resenha", c: "var(--res)", tag: "app de call com transmissão · TypeScript", alias: ["resenha", "call"] },
  };
  const findProject = (q) => Object.values(PROJECTS).find((p) => p.alias.includes(q));
  const go = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); };

  /* ---------- básico ---------- */
  $("#year").textContent = new Date().getFullYear();

  const menuBtn = $("#menu-btn"), nav = $("#nav");
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", open);
    nav.classList.toggle("open", open);
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => { menuBtn.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }));

  // revelar ao rolar
  const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".reveal").forEach((el) => io.observe(el));

  // contadores
  $$(".count").forEach((el) => {
    const to = +el.dataset.to; if (reduce) return;
    el.textContent = "0"; const t0 = performance.now(), dur = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });

  // brilho que segue o mouse + holofote nos cartões
  let raf = 0, mx = 0, my = 0;
  addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      document.documentElement.style.setProperty("--mx-x", mx + "px");
      document.documentElement.style.setProperty("--mx-y", my + "px");
    });
  }, { passive: true });
  $$(".project").forEach((card) => card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--px", ((e.clientX - r.left) / r.width) * 100 + "%");
    card.style.setProperty("--py", ((e.clientY - r.top) / r.height) * 100 + "%");
  }));

  /* ---------- terminal ---------- */
  const body = $("#term-body"), form = $("#term-form"), input = $("#term-in");
  const hist = []; let hIdx = 0;
  const line = (html, cls = "out") => { const p = document.createElement("p"); p.className = cls; p.innerHTML = html; body.appendChild(p); body.scrollTop = body.scrollHeight; return p; };
  const echo = (cmd) => line(`<b>$</b> ${esc(cmd)}`, "cmd");
  const projBtn = (p) => `<button type="button" class="proj" style="--c:${p.c}" data-go="${p.id}">${p.name.toLowerCase().replace(/ /g, "-")}/</button>`;

  const COMMANDS = {
    ajuda() {
      line("comandos disponíveis:", "ok");
      line("  projetos    lista os projetos\n  nova · planilhas · extreme · aurora · resenha\n  whoami      quem sou eu\n  stack       tecnologias que uso\n  baixar      baixar a Aurora (Windows)\n  github      abrir meu GitHub\n  limpar      limpar a tela");
    },
    whoami() { line("Rian Alves: desenvolvedor, estudante de ADS (4º período concluído).\nCrio programas que resolvem problemas do meu dia a dia."); },
    projetos() {
      Object.values(PROJECTS).forEach((p) => line(`${projBtn(p)}  <span>${p.tag}</span>`));
      line("dica: clique num nome ou digite o nome do projeto", "ok");
    },
    stack() { line("linguagens:  Python · C# · GDScript · JavaScript · TypeScript\nframeworks:  .NET/WPF · Godot 4 · React · Electron · PySide6\nnuvem:       Firebase · Cloudflare · WebRTC\nIA:          Claude Code · Claude · Meshy · Ollama · Whisper"); setTimeout(() => go("stack"), 500); },
    github() { line('abrindo <a href="https://github.com/RianAlvesTi" target="_blank" rel="noopener noreferrer">github.com/RianAlvesTi</a> …'); open("https://github.com/RianAlvesTi", "_blank", "noopener"); },
    baixar() { line('baixando o instalador da Aurora (Windows 11) … <a href="https://github.com/RianAlvesTi/aurora/releases/latest/download/Instalar-Aurora.exe">Instalar-Aurora.exe</a>', "out"); location.href = "https://github.com/RianAlvesTi/aurora/releases/latest/download/Instalar-Aurora.exe"; },
    limpar() { body.innerHTML = ""; },
    data() { line(new Date().toLocaleString("pt-BR")); },
    sudo() { line("Permissão negada. Mas boa tentativa 😄", "err"); },
  };
  const ALIASES = { help: "ajuda", "?": "ajuda", ls: "projetos", sobre: "whoami", clear: "limpar", cls: "limpar", contato: "github", download: "baixar", date: "data" };

  function run(raw) {
    const cmd = raw.trim(); if (!cmd) return;
    echo(cmd); hist.push(cmd); hIdx = hist.length;
    let [head, ...rest] = cmd.toLowerCase().split(/\s+/);
    if (["cd", "abrir", "open"].includes(head) && rest.length) { head = rest.join(" ").replace(/\/$/, ""); rest = []; }
    if (head === "echo") return line(esc(cmd.slice(5)));
    const p = findProject(head) || findProject(cmd.toLowerCase().replace(/\/$/, ""));
    if (p) { line(`→ ${p.name}: ${p.tag}`, "ok"); setTimeout(() => go(p.id), 400); return; }
    const fn = COMMANDS[head] || COMMANDS[ALIASES[head]];
    if (fn) return fn(rest);
    line(`comando não encontrado: ${esc(head)}. Digite <b>ajuda</b>.`, "err");
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && hist.length) { hIdx = Math.max(0, hIdx - 1); input.value = hist[hIdx]; e.preventDefault(); }
    if (e.key === "ArrowDown" && hist.length) { hIdx = Math.min(hist.length, hIdx + 1); input.value = hist[hIdx] || ""; e.preventDefault(); }
    if (e.key === "Tab") {
      const v = input.value.toLowerCase(); if (!v) return;
      const all = [...Object.keys(COMMANDS), ...Object.keys(PROJECTS)];
      const m = all.find((c) => c.startsWith(v)); if (m) { input.value = m; e.preventDefault(); }
    }
  });
  $("#term").addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]"); if (b) return go(b.dataset.go);
    const chip = e.target.closest("[data-cmd]"); if (chip) return run(chip.dataset.cmd);
    if (!e.target.closest("a, button") && !getSelection().toString()) input.focus({ preventScroll: true });
  });

  (async function intro() {
    const typeCmd = async (txt) => {
      const p = line("<b>$</b> ", "cmd");
      for (const ch of txt) { p.innerHTML += esc(ch); await sleep(55); }
      await sleep(250);
    };
    await sleep(500);
    await typeCmd("whoami"); COMMANDS.whoami();
    await sleep(400);
    await typeCmd("ls projetos/"); line(Object.values(PROJECTS).map(projBtn).join("  "));
    line("digite <b>ajuda</b> ou clique num projeto ↑", "ok");
  })();

  /* ---------- Nova ---------- */
  const NOVA = [
    { me: "Nova, abre o Spotify e põe o volume em 30.", tools: ["abrir_app(\"spotify\")", "volume(30)"], nv: "Pronto, Spotify aberto." },
    { me: "Nova, envia mensagem para o Lucas: pergunta se ele vai participar da reunião às 4 horas.", tools: ["whatsapp_enviar(\"Lucas\", \"Você vai participar da reunião às 4 horas?\")"], nv: "Mandei para o Lucas." },
    { me: "Nova, a cada 2 horas me lembra de beber água.", tools: ["lembrete(cada=\"2h\", texto=\"beber água\")"], nv: "Combinado, vou te lembrar." },
    { me: "Nova, quanto é 18% de 2.350?", tools: ["calcular(\"2350 * 0.18\")"], nv: "Dá 423." },
  ];
  const log = $("#nova-log"), orb = $("#nova-orb"), state = $("#nova-state"), nBtns = $$("#nova-actions button");
  const say = (cls, txt) => { const p = document.createElement("p"); p.className = cls; p.textContent = txt; log.appendChild(p); log.scrollTop = log.scrollHeight; return p; };
  nBtns.forEach((b) => b.addEventListener("click", async () => {
    const s = NOVA[+b.dataset.i];
    nBtns.forEach((x) => (x.disabled = true));
    $(".sys", log)?.remove();
    orb.className = "orb listen"; state.textContent = "ouvindo…";
    const p = say("me", "");
    for (const w of s.me.split(" ")) { p.textContent += (p.textContent ? " " : "") + w; log.scrollTop = log.scrollHeight; await sleep(90); }
    orb.className = "orb"; state.textContent = "pensando…"; await sleep(650);
    for (const t of s.tools) { say("tool", "→ " + t); await sleep(320); }
    orb.className = "orb speak"; state.textContent = "falando";
    const r = say("nv", "");
    for (const ch of s.nv) { r.textContent += ch; log.scrollTop = log.scrollHeight; await sleep(16); }
    await sleep(500);
    orb.className = "orb"; state.textContent = "conversa aberta";
    nBtns.forEach((x) => (x.disabled = false));
  }));

  /* ---------- segmentos com abas (Minhas Planilhas) ---------- */
  const planImg = $("#plan-img");
  $$("#minhas-planilhas .seg button").forEach((b, _, all) => b.addEventListener("click", () => {
    all.forEach((x) => x.setAttribute("aria-selected", x === b));
    planImg.classList.add("fade");
    setTimeout(() => { planImg.src = b.dataset.src; planImg.alt = b.dataset.alt; planImg.onload = () => planImg.classList.remove("fade"); }, 180);
  }));

  /* ---------- Extreme MX ---------- */
  const TRICKS = {
    j: ["Superman", "Cliffhanger", 500], k: ["Nac-Nac", "Lazy Boy", 400], l: ["Heel Clicker", "Indian Air", 450], u: ["Captain Morgan", "Hart Attack", 550],
  };
  const stage = $("#mx-stage"), pop = $("#mx-pop"), scoreEl = $("#mx-score"), comboEl = $("#mx-combo"), mxImg = $("#mx-img");
  let score = 0, combo = 0, comboT = 0, lastKey = "", lastT = 0;
  function trick(k, shift) {
    const now = performance.now();
    let name, pts;
    const pair = lastKey && now - lastT < 350 ? [lastKey, k].sort().join("") : "";
    if (pair === "jk") { name = shift ? "Mortal em pé" : "Rock Solid"; pts = 900; }
    else if (pair === "lu") { name = shift ? "Surfista" : "Tsunami"; pts = 950; }
    else { const t = TRICKS[k]; name = shift ? t[1] : t[0]; pts = shift ? t[2] + 200 : t[2]; }
    lastKey = k; lastT = now;
    combo = Math.min(combo + 1, 9); clearTimeout(comboT); comboT = setTimeout(() => { combo = 0; comboEl.textContent = ""; }, 2200);
    const gain = pts * combo; score += gain;
    scoreEl.textContent = score.toLocaleString("pt-BR");
    comboEl.textContent = combo > 1 ? `COMBO x${combo}` : "";
    pop.innerHTML = `<span>${name}<small>+${gain.toLocaleString("pt-BR")}</small></span>`;
    stage.classList.remove("shake"); void stage.offsetWidth; stage.classList.add("shake");
    const btn = $(`#mx-btns [data-k="${k}"]`);
    if (btn) { btn.classList.add("hit"); setTimeout(() => btn.classList.remove("hit"), 160); }
  }
  $$("#mx-btns button").forEach((b) => b.addEventListener("click", (e) => trick(b.dataset.k, e.shiftKey)));
  let mxVisible = false;
  new IntersectionObserver(([e]) => (mxVisible = e.isIntersecting), { threshold: .35 }).observe($("#extreme-mx"));
  addEventListener("keydown", (e) => {
    if (!mxVisible || isTyping() || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const k = e.key.toLowerCase(); if (TRICKS[k]) { trick(k, e.shiftKey); e.preventDefault(); }
  });
  $$("#mx-thumbs button").forEach((b, _, all) => b.addEventListener("click", () => {
    all.forEach((x) => x.setAttribute("aria-pressed", x === b));
    mxImg.style.opacity = 0;
    setTimeout(() => { mxImg.src = b.dataset.src; mxImg.alt = b.dataset.alt; mxImg.onload = () => (mxImg.style.opacity = 1); }, 200);
  }));

  /* ---------- Aurora: Alt+Tab ---------- */
  const desk = $("#aur-desk"), wins = $$(".aur-win", desk), aurName = $("#aur-name");
  const NAMES = { fileira: "Fileira", carrossel: "Carrossel", grade: "Grade", pilha: "Pilha 3D", arco: "Arco" };
  let aurStyle = "fileira", sel = 0;
  function layout() {
    const W = desk.clientWidth, n = wins.length, s = Math.min(1, (W - 30) / (n * 150));
    wins.forEach((w, i) => {
      let t = "", o = 1, z = 1;
      const rel = ((i - sel + n + 2) % n) - 2; // -2..2, posição relativa à selecionada
      if (aurStyle === "fileira") {
        t = `translateX(${(i - (n - 1) / 2) * 150 * s}px) scale(${(i === sel ? 1.14 : .92) * s})`;
      } else if (aurStyle === "carrossel") {
        const a = rel * (2 * Math.PI / n), R = 210 * s;
        t = `translate3d(${Math.sin(a) * R}px, ${-Math.cos(a) * 18}px, ${(Math.cos(a) - 1) * R}px) scale(${s * 1.05})`;
        o = .45 + .55 * (Math.cos(a) + 1) / 2; z = 10 - Math.abs(rel);
      } else if (aurStyle === "grade") {
        const col = i % 3, row = Math.floor(i / 3), off = row ? .5 : 1;
        t = `translate(${(col - off) * 156 * s}px, ${(row - .5) * 112 * s - 8}px) scale(${(i === sel ? 1.06 : .95) * s})`;
      } else if (aurStyle === "pilha") {
        const d = (i - sel + n) % n;
        t = `translate3d(${d * 30 * s - 40 * s}px, ${-d * 16 + 18}px, ${-d * 80}px) rotateY(-22deg) scale(${1.15 * s})`;
        o = 1 - d * .16; z = n - d;
      } else if (aurStyle === "arco") {
        const k = i - (n - 1) / 2;
        t = `translate(${k * 108 * s}px, ${Math.abs(k) * Math.abs(k) * 9 + (i === sel ? -22 : 10)}px) rotate(${k * 9}deg) scale(${s})`;
        z = i === sel ? 10 : 5 - Math.abs(k);
      }
      w.style.transform = t; w.style.opacity = o; w.style.zIndex = z;
      w.classList.toggle("sel", i === sel);
    });
  }
  $$("#aur-styles button").forEach((b, _, all) => b.addEventListener("click", () => {
    all.forEach((x) => x.setAttribute("aria-checked", x === b));
    aurStyle = b.dataset.s; aurName.textContent = NAMES[aurStyle]; layout();
  }));
  wins.forEach((w, i) => w.addEventListener("click", () => { sel = i; layout(); }));
  let aurTimer = 0;
  new IntersectionObserver(([e]) => {
    clearInterval(aurTimer);
    if (e.isIntersecting && !reduce) aurTimer = setInterval(() => { sel = (sel + 1) % wins.length; layout(); }, 1500);
  }, { threshold: .3 }).observe(desk);
  addEventListener("resize", layout); layout();

  /* ---------- Resenha ---------- */
  const MODES = {
    jogo: { res: "1080p", fps: "60", up: "~14", w: "75%" },
    filme: { res: "1080p", fps: "30", up: "~12", w: "62%" },
    max: { res: "1440p", fps: "60", up: "~22", w: "100%" },
    fraca: { res: "720p", fps: "30", up: "~5", w: "28%" },
  };
  $$("#res-modes button").forEach((b, _, all) => b.addEventListener("click", () => {
    all.forEach((x) => x.setAttribute("aria-checked", x === b));
    const m = MODES[b.dataset.m];
    [["#res-res", m.res], ["#res-fps", m.fps], ["#res-up", m.up]].forEach(([sel, v]) => {
      const el = $(sel); el.textContent = v; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    });
    $("#res-bar").style.setProperty("--w", m.w);
    $("#res-bar-l").textContent = `${m.res} · ${m.fps}`;
  }));

  /* ---------- Stack ↔ projetos ---------- */
  const map = $$("#stack-map span");
  const light = (ids) => map.forEach((s) => s.classList.toggle("on", ids.includes(s.dataset.id)));
  $$(".tech li").forEach((li) => {
    const ids = li.dataset.p.split(" ");
    ["mouseenter", "focus"].forEach((ev) => li.addEventListener(ev, () => light(ids)));
    ["mouseleave", "blur"].forEach((ev) => li.addEventListener(ev, () => light([])));
    li.addEventListener("click", () => light(ids));
  });

  /* ---------- Paleta Ctrl+K ---------- */
  const dlg = $("#cmdk"), cIn = $("#cmdk-in"), cList = $("#cmdk-list");
  const ITEMS = [
    ...Object.values(PROJECTS).map((p) => ({ t: p.name, sub: p.tag.split(" · ")[0], ico: "◆", c: p.c, run: () => go(p.id) })),
    { t: "Stack de tecnologias", sub: "seção", ico: "#", run: () => go("stack") },
    { t: "Sobre mim", sub: "seção", ico: "#", run: () => go("sobre") },
    { t: "Contato", sub: "seção", ico: "#", run: () => go("contato") },
    { t: "Baixar a Aurora", sub: "Windows 11", ico: "⬇", run: () => (location.href = "https://github.com/RianAlvesTi/aurora/releases/latest/download/Instalar-Aurora.exe") },
    { t: "Abrir o Minhas Planilhas", sub: "app web", ico: "↗", run: () => open("https://minhas-planilhas-dfe34.web.app", "_blank", "noopener") },
    { t: "GitHub", sub: "RianAlvesTi", ico: "↗", run: () => open("https://github.com/RianAlvesTi", "_blank", "noopener") },
    { t: "Terminal", sub: "voltar ao topo", ico: ">", run: () => { go("inicio"); setTimeout(() => input.focus({ preventScroll: true }), 500); } },
  ];
  let shown = [], active = 0;
  const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function render() {
    const q = norm(cIn.value.trim());
    shown = ITEMS.filter((it) => !q || norm(it.t + " " + it.sub).includes(q));
    active = Math.min(active, Math.max(0, shown.length - 1));
    cList.innerHTML = shown.length ? "" : '<li aria-disabled="true">Nada encontrado</li>';
    shown.forEach((it, i) => {
      const li = document.createElement("li");
      li.setAttribute("role", "option"); li.setAttribute("aria-selected", i === active);
      if (it.c) li.style.setProperty("--c", it.c);
      li.innerHTML = `<i>${it.ico}</i><span></span><small></small>`;
      li.querySelector("span").textContent = it.t; li.querySelector("small").textContent = it.sub;
      li.addEventListener("click", () => choose(i));
      li.addEventListener("mousemove", () => { if (active !== i) { active = i; render(); } });
      cList.appendChild(li);
    });
  }
  function choose(i) { const it = shown[i]; if (!it) return; dlg.close(); it.run(); }
  function openCmdk() { cIn.value = ""; active = 0; render(); dlg.showModal(); cIn.focus(); }
  $("#cmdk-open").addEventListener("click", openCmdk);
  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg.open ? dlg.close() : openCmdk(); }
    else if (e.key === "/" && !isTyping() && !dlg.open) { e.preventDefault(); openCmdk(); }
  });
  cIn.addEventListener("input", () => { active = 0; render(); });
  cIn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { active = (active + 1) % Math.max(1, shown.length); render(); e.preventDefault(); }
    if (e.key === "ArrowUp") { active = (active - 1 + shown.length) % Math.max(1, shown.length); render(); e.preventDefault(); }
    if (e.key === "Enter") { e.preventDefault(); choose(active); }
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
})();
