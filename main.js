const $ = (s, el = document) => el.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ICONS = {
  truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  test: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 14h9"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[k] || ""}</svg>`;
const STATUS = { Live: "#4CAF50", Production: "#2196F3", Completed: "#7E57C2", "In Progress": "#F57C00" };

$("#yr").textContent = new Date().getFullYear();

$("#timeline").innerHTML = EXPERIENCE.map(e => `
  <article class="job reveal">
    <span class="dot"></span>
    <div class="job-head">
      <div><h3>${esc(e.role)}</h3><p class="org">${esc(e.org)} · <span class="muted">${esc(e.place)}</span></p></div>
      <span class="dates">${esc(e.dates)}</span>
    </div>
    <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
  </article>`).join("");

$("#skillGroups").innerHTML = SKILLS.map(g => `
  <div class="sg reveal" style="--c:${g.color}">
    <div class="sg-head"><span class="sg-dot"></span><span>${esc(g.group)}</span><span class="sg-line"></span></div>
    <div class="chips">${g.items.map(i => `<span class="chip">${esc(i)}</span>`).join("")}</div>
  </div>`).join("");

$("#projectGrid").innerHTML = PROJECTS.map(p => `
  <button class="card reveal" data-id="${p.id}" style="--a:${p.accent};--s:${STATUS[p.status] || "#fff"}">
    <span class="glow"></span>
    <div class="card-top"><span class="icon">${icon(p.icon)}</span><span class="status">${esc(p.status)}</span></div>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.short)}</p>
    <div class="tags">${p.tags.slice(0, 3).map(t => `<span>${esc(t)}</span>`).join("")}${p.tags.length > 3 ? `<span>+${p.tags.length - 3}</span>` : ""}</div>
    <span class="arrow">↗</span>
  </button>`).join("");

const modal = $("#modal");
function openProject(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  $("#modalBody").innerHTML = `
    <span class="status" style="--s:${STATUS[p.status] || "#fff"}">${esc(p.status)}</span>
    <h3>${esc(p.title)}</h3>
    <p class="long">${esc(p.longDesc)}</p>
    <div class="mtags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="btns left">
      ${p.liveUrl ? `<a class="btn primary" href="${p.liveUrl}" target="_blank" rel="noopener">View Live ↗</a>` : ""}
      ${p.githubUrl ? `<a class="btn" href="${p.githubUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
    </div>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
$("#projectGrid").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openProject(c.dataset.id); });
modal.addEventListener("click", e => { if (e.target === modal || e.target.closest(".close")) closeModal(); });
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

const navLinks = document.querySelectorAll("#nav .links a");
const secIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.dataset.s === e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach(s => secIO.observe(s));
addEventListener("scroll", () => $("#nav").classList.toggle("solid", scrollY > 40), { passive: true });

(() => {
  const cv = $("#stars"), ctx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, stars = [], shooters = [], dpr = Math.min(devicePixelRatio || 1, 2);
  function resize() {
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + "px"; cv.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round(w * h / 6000) }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.2 + 0.2,
      a: Math.random(), da: (Math.random() * 0.01 + 0.002) * (Math.random() < 0.5 ? -1 : 1), vy: Math.random() * 0.08 + 0.02
    }));
  }
  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.a += s.da; if (s.a > 1 || s.a < 0.1) s.da *= -1;
      s.y -= s.vy; if (s.y < 0) s.y = h;
      ctx.globalAlpha = s.a; ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    }
    if (Math.random() < 0.012) shooters.push({ x: Math.random() * w, y: Math.random() * h * 0.5, len: 80 + Math.random() * 80, life: 1 });
    shooters = shooters.filter(s => s.life > 0);
    for (const s of shooters) {
      const g = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y - s.len * 0.4);
      g.addColorStop(0, `rgba(240,192,64,${s.life})`); g.addColorStop(1, "rgba(240,192,64,0)");
      ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.len, s.y - s.len * 0.4); ctx.stroke();
      s.x += 9; s.y += 3.6; s.life -= 0.02;
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  resize(); addEventListener("resize", resize); frame();
})();
