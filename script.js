const IMG = {
  hero: "assets/hero.jpg",
  p006: "assets/p006.jpg",
  p024: "assets/p024.jpg",
  p026: "assets/p026.jpg",
  p000: "assets/p000.jpg",
  o003: "assets/o003.jpg",
  p014: "assets/p014.jpg",
  p017: "assets/p017.jpg",
  p023: "assets/p023.jpg",
  p007: "assets/p007.jpg",
  p012: "assets/p012.jpg",
  p025: "assets/p025.jpg",
  o005: "assets/o005.jpg",
  p021: "assets/p021.jpg",
  p015: "assets/p015.jpg",
  o001: "assets/o001.jpg",
  o002: "assets/o002.jpg",
  o007: "assets/o007.jpg",
  o006: "assets/o006.jpg",
  p019: "assets/p019.jpg",
  p020: "assets/p020.jpg",
  o010: "assets/o010.jpg",
  p028: "assets/p028.jpg",
  p005: "assets/p005.jpg",
  p027: "assets/p027.jpg",
};
const SANITY = { projectId: "jgjyjyib", dataset: "production" };
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s == null ? "" : s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const bg = (u) => 'url("' + String(u).replace(/"/g, "%22") + '")';
const brl = (n) => "R$ " + Number(n).toLocaleString("pt-BR");
let WA = "5518991017888";
$$("[data-k]").forEach((e) => (e.style.backgroundImage = bg(IMG[e.dataset.k])));
const D = {
  tag: "Fotografar é guardar aquilo que o tempo inevitavelmente leva.",
  s1: "Sou Naoki Okubo. Meu trabalho transita entre retratos, lifestyle, casais e eventos, procurando encontrar beleza nas coisas que acontecem naturalmente: um olhar, um movimento, uma presença, um instante que não volta.",
  s2: "Minha fotografia é atravessada por referências dos anos 2000, cores vivas, luz orgânica e tons verdes. Imagens com vida, personalidade e a sensação de uma memória que acabou de acontecer.",
  sf: [IMG.o002, IMG.o001],
  hf: IMG.hero,
  tel: "(18) 99101-7888",
  wa: "5518991017888",
  email: "okubo.naoki00@gmail.com",
  ig: "okubofoto",
  pv: "No PIX, transferência bancária ou dinheiro.",
  pp: "Com juros da maquininha. Enviamos um link de pagamento.",
  pk: [
    {
      g: "l",
      n: "Básico",
      d: ["1 hora", "15 fotos finais, editadas profissionalmente."],
      p: 400,
      u: IMG.o005,
    },
    {
      g: "l",
      n: "Médio",
      d: ["1h30", "25 fotos finais, editadas profissionalmente."],
      p: 650,
      u: IMG.o007,
      top: 1,
    },
    {
      g: "l",
      n: "Premium",
      d: ["2 horas", "45 fotos finais, editadas profissionalmente."],
      p: 1100,
      u: IMG.o006,
    },
    {
      g: "c",
      n: "Pré-wedding",
      d: ["Para casais que estão se preparando para casar"],
      p: 700,
      from: 1,
      u: IMG.p019,
      pb: 1,
    },
    {
      g: "c",
      n: "Cartório",
      d: ["Cerimônia civil + registros do casal"],
      p: 500,
      from: 1,
      u: IMG.p020,
      pb: 1,
    },
    { g: "c", n: "Casamento", d: ["Cobertura do evento"], p: 750, from: 1, u: IMG.o010, pb: 1 },
  ],
  gal: [
    ["p014", "cas"],
    ["o005", "ret"],
    ["p023", "stl"],
    ["p017", "cas"],
    ["p007", "ret"],
    ["p028", "stl"],
    ["p015", "cas"],
    ["p012", "ret"],
    ["p025", "stl"],
    ["o003", "cas"],
    ["p005", "ret"],
    ["p027", "stl"],
    ["p021", "cas"],
    ["o007", "ret"],
    ["p024", "stl"],
    ["p019", "cas"],
    ["p006", "ret"],
    ["p026", "stl"],
  ].map(([k, c]) => ({ u: IMG[k], c, a: "Foto de " + c })),
};
const label = (x) =>
  (x.g == "l" ? "Retratos & Lifestyle – " : "") +
  x.n +
  " (" +
  (x.from ? "a partir de " : "") +
  brl(x.p) +
  ")";
const card = (x) =>
  `<div class="card tilt rv in${x.top ? " top" : ""}"><div class="i"><h3>${esc(x.n)}</h3>${x.d.map((t) => "<small>" + esc(t) + "</small>").join("")}${x.from ? "<small>a partir de</small>" : ""}<div class="pr">${brl(x.p)}</div><a class="btn" href="#contato" data-p="${esc(label(x))}">Quero este</a></div><div class="ph"${x.pb ? ' style="filter:grayscale(1)"' : ""} data-u="${esc(x.u)}"></div></div>`;
function render(m) {
  $("#tag").textContent = m.tag;
  $("#s1").textContent = m.s1;
  $("#s2").textContent = m.s2;
  m.sf.forEach((u, i) => {
    const e = $("#sf" + (i + 1));
    if (e && u) e.style.backgroundImage = bg(u);
  });
  $("#pv").textContent = m.pv;
  $("#pp").textContent = m.pp;
  WA = String(m.wa).replace(/\D/g, "");
  $(".wa").href =
    "https://wa.me/" +
    WA +
    "?text=" +
    encodeURIComponent("Olá, Naoki! Vi seu site e quero fotografar.");
  $("#ct").innerHTML =
    esc(m.tel) +
    " · " +
    esc(m.email) +
    ' · <a href="https://instagram.com/okubofoto/?hl=pt-br~' +
    esc(m.ig) +
    '" target="_blank" rel="noopener">@' +
    esc(m.ig) +
    "</a>";
  $("#pk1").innerHTML = m.pk
    .filter((x) => x.g == "l")
    .map(card)
    .join("");
  $("#pk2").innerHTML = m.pk
    .filter((x) => x.g != "l")
    .map(card)
    .join("");
  $$(".card .ph[data-u]").forEach((e) => (e.style.backgroundImage = bg(e.dataset.u)));
  $("#s").innerHTML =
    m.pk.map((x) => "<option>" + esc(label(x)) + "</option>").join("") +
    "<option>Ainda não sei, quero conversar</option>";
  $("#gal").innerHTML = m.gal
    .map(
      (x) =>
        `<button type="button" class="ph" data-c="${esc(x.c)}" aria-label="Ampliar foto"><img loading="lazy" alt="${esc(x.a)}" src="${esc(x.u)}"></button>`,
    )
    .join("");
  const t = $("#tabs .on");
  if (t)
    $$("#gal .ph").forEach(
      (p) => (p.style.display = t.dataset.c == "all" || p.dataset.c == t.dataset.c ? "" : "none"),
    );
  if (m.hf) $("#hf").style.backgroundImage = bg(m.hf);
}
$("#tabs").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  $$("#tabs button").forEach((x) => x.classList.toggle("on", x == b));
  $$("#gal .ph").forEach(
    (p) => (p.style.display = b.dataset.c == "all" || p.dataset.c == b.dataset.c ? "" : "none"),
  );
};
const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.12 },
);
$$(".rv").forEach((e) => io.observe(e));
document.addEventListener("mousemove", (e) => {
  const c = e.target.closest && e.target.closest(".tilt");
  if (!c) return;
  const r = c.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width - 0.5,
    y = (e.clientY - r.top) / r.height - 0.5;
  c.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`;
});
document.addEventListener("mouseout", (e) => {
  const c = e.target.closest && e.target.closest(".tilt");
  if (c && !c.contains(e.relatedTarget)) c.style.transform = "";
});
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("[data-p]");
  if (!a) return;
  const s = $("#s");
  [...s.options].forEach((o, i) => o.text == a.dataset.p && (s.selectedIndex = i));
});
$("#f").onsubmit = (e) => {
  e.preventDefault();
  const t = `Olá, Naoki! Me chamo ${$("#n").value}. Tenho interesse em: ${$("#s").value}.${$("#d").value ? " Data/período: " + $("#d").value + "." : ""}`;
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(t), "_blank");
};
addEventListener("pointermove", (e) => {
  const f = $("#hf");
  if (!f || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const x = e.clientX / innerWidth - 0.5,
    y = e.clientY / innerHeight - 0.5;
  f.style.transform = "scale(1.08) translate(" + -x * 22 + "px," + -y * 14 + "px)";
});
render(D);
{
  const mq = $(".mq div");
  mq.innerHTML = mq.innerHTML.repeat(3);
}
const Q =
  '{"s":*[_id=="siteSettings"][0]{...,"heroFoto":heroFoto.asset->url,"sobreFotos":sobreFotos[].asset->url},"p":*[_type=="package"]|order(ordem asc){...,"foto":foto.asset->url},"g":*[_type=="galleryItem"]|order(ordem asc){categoria,alt,"foto":foto.asset->url}}';
const im = (u, w) => u + "?w=" + w + "&auto=format";
(async () => {
  if (!SANITY.projectId || SANITY.projectId.indexOf("SEU_") == 0) return;
  try {
    const r = await fetch(
      "https://" +
        SANITY.projectId +
        ".apicdn.sanity.io/v2024-01-01/data/query/" +
        SANITY.dataset +
        "?query=" +
        encodeURIComponent(Q),
    );
    const x = (await r.json()).result || {},
      s = x.s || {},
      m = Object.assign({}, D);
    if (s.tagline) m.tag = s.tagline;
    if (s.sobre1) m.s1 = s.sobre1;
    if (s.sobre2) m.s2 = s.sobre2;
    if (s.sobreFotos && s.sobreFotos.length) m.sf = s.sobreFotos.map((u) => im(u, 900));
    if (s.heroFoto) m.hf = im(s.heroFoto, 1800);
    [
      "telefone:tel",
      "whatsapp:wa",
      "email:email",
      "instagram:ig",
      "pagamentoAvista:pv",
      "pagamentoParcelado:pp",
    ].forEach((p) => {
      const [a, b] = p.split(":");
      if (s[a]) m[b] = s[a];
    });
    if (x.p && x.p.length)
      m.pk = x.p.map((o) => ({
        g: o.grupo == "casamentos" ? "c" : "l",
        n: o.nome,
        d: String(o.detalhes || "")
          .split("\n")
          .filter(Boolean),
        p: o.preco,
        from: o.aPartirDe,
        top: o.destaque,
        pb: o.pretoEBranco,
        u: o.foto ? im(o.foto, 800) : "",
      }));
    if (x.g && x.g.length)
      m.gal = x.g
        .filter((o) => o.foto)
        .map((o) => ({ u: im(o.foto, 900), c: o.categoria, a: o.alt || "Foto do portfólio" }));
        m.wa = "5518991017888";
    render(m);
  } catch (e) {}
})();

/* ===== Carrossel do portfólio + lightbox ===== */
const car = $("#car");
const track = $("#gal");
const lb = $("#lb");
const lbImg = $("#lb-img");
const lbCap = $("#lb-cap");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const slides = () => $$("#gal .ph").filter((p) => p.style.display !== "none");
let holdUntil = 0;
let hovering = false;
let inView = false;
let lbList = [];
let lbIdx = 0;
let lastFocus = null;
const pause = (ms) => (holdUntil = Date.now() + ms);

function step(dir) {
  const list = slides();
  if (!list.length) return;
  const w = list[0].offsetWidth + 14;
  const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  if (dir > 0 && atEnd) track.scrollTo({ left: 0 });
  else if (dir < 0 && track.scrollLeft < 4) track.scrollTo({ left: track.scrollWidth });
  else track.scrollBy({ left: dir * w });
}
car.querySelector(".prev").onclick = () => {
  pause(6000);
  step(-1);
};
car.querySelector(".next").onclick = () => {
  pause(6000);
  step(1);
};
["pointerdown", "touchstart", "wheel", "keydown"].forEach((ev) =>
  car.addEventListener(ev, () => pause(6000), { passive: true }),
);
car.addEventListener("pointerenter", (e) => (hovering = e.pointerType === "mouse"));
car.addEventListener("pointerleave", () => (hovering = false));
new IntersectionObserver((es) => (inView = es[0].isIntersecting)).observe(car);
$("#tabs").addEventListener("click", () => track.scrollTo({ left: 0, behavior: "auto" }));

// Passa as fotos sozinho; para ao tocar, passar o mouse ou abrir uma foto
if (!reduceMotion) {
  setInterval(() => {
    if (inView && lb.hidden && !hovering && Date.now() > holdUntil) step(1);
  }, 3500);
}

function showPhoto(i) {
  lbIdx = (i + lbList.length) % lbList.length;
  const img = lbList[lbIdx].querySelector("img");
  lbImg.src = img.currentSrc || img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = `${lbIdx + 1} / ${lbList.length}`;
}
function openPhoto(slide) {
  lbList = slides();
  lastFocus = document.activeElement;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  showPhoto(lbList.indexOf(slide));
  lb.querySelector(".lb-x").focus();
}
function closePhoto() {
  lb.hidden = true;
  document.body.style.overflow = "";
  lbImg.removeAttribute("src");
  pause(6000);
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
track.addEventListener("click", (e) => {
  const s = e.target.closest(".ph");
  if (s) openPhoto(s);
});
lb.addEventListener("click", (e) => {
  if (e.target === lb || e.target.closest(".lb-x")) closePhoto();
  else if (e.target.closest(".lb-prev")) showPhoto(lbIdx - 1);
  else if (e.target.closest(".lb-next")) showPhoto(lbIdx + 1);
});
let touchX = null;
lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 50) showPhoto(lbIdx + (dx < 0 ? 1 : -1));
});
addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closePhoto();
  if (e.key === "ArrowLeft") showPhoto(lbIdx - 1);
  if (e.key === "ArrowRight") showPhoto(lbIdx + 1);
  if (e.key === "Tab") {
    const f = [...lb.querySelectorAll("button")];
    if (e.shiftKey && document.activeElement === f[0]) {
      e.preventDefault();
      f[f.length - 1].focus();
    } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
      e.preventDefault();
      f[0].focus();
    }
  }
});
