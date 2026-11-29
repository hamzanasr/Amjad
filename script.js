/* ============================================================
   معرض الأعمال — لإضافة صورة لأي عمل:
   ضع الصورة داخل assets/work/ ثم أضف للعنصر:  image: "assets/work/اسم-الصورة.jpg"
   ============================================================ */
const WORKS = [
  {
    title: "وكالة مسج للتسويق والدعاية والإعلان",
    cat: "سوشيال ميديا · حملات إعلانية",
    glyph: "مسج",
    bg: "radial-gradient(90% 90% at 80% 10%,#fff 0%,#ece8ff 55%,#dcd6ff 100%)",
    link: "https://drive.google.com/drive/folders/1lKK-wy_MRDVElWmXaSPW-jf_8P9VSawu",
  },
  {
    title: "مؤسسة ابتكار التميز للخدمات التجارية",
    cat: "هوية بصرية · محتوى",
    glyph: "ابتكار",
    bg: "radial-gradient(90% 90% at 20% 0%,#fff 0%,#f8e8ee 55%,#f1d6e1 100%)",
    link: "https://drive.google.com/drive/folders/1yJ13LwN2iqbB34Oig6zFyWq-HhQmlLNM",
  },
  {
    title: "الفيديوهات الإعلانية",
    cat: "موشن جرافيك",
    glyph: "حركة",
    bg: "radial-gradient(90% 90% at 50% 0%,#fff 0%,#e6f0fb 60%,#d3e3f6 100%)",
    link: "https://drive.google.com/drive/folders/1vqfmQpS7kOC31s9xAPDa7kQaBjzXgRzA",
  },
  {
    title: "علامات الأزياء والعبايات",
    cat: "موناليزا · عباية كوين · برادو",
    glyph: "أناقة",
    bg: "radial-gradient(90% 90% at 50% 0%,#fff 0%,#f6efe2 60%,#ecdfc6 100%)",
    link: "https://www.behance.net/Amjadesigner",
  },
  {
    title: "معرض الشعارات والهويات",
    cat: "Behance",
    glyph: "هوية",
    bg: "radial-gradient(90% 90% at 50% 0%,#fff 0%,#ece8ff 50%,#f8e8ee 100%)",
    link: "https://www.behance.net/gallery/203986161/_",
  },
];

const arrow = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

document.getElementById("works").innerHTML = WORKS.map((w) => `
  <a class="work reveal" href="${w.link}" target="_blank" rel="noopener">
    <div class="work__art" style="background:${w.bg}">
      ${w.image ? `<img src="${w.image}" alt="${w.title}" loading="lazy">` : `<span class="work__glyph">${w.glyph}</span>`}
    </div>
    <div class="work__body">
      <div><span class="work__cat">${w.cat}</span><h3>${w.title}</h3></div>
      <span class="work__go">${arrow}</span>
    </div>
  </a>`).join("");

/* ---------- logo marks: inline the shared stroke so each copy can animate ---------- */
const mark = document.getElementById("mark");
document.querySelectorAll("svg use[href='#mark']").forEach((u) => {
  const g = mark.cloneNode(true);
  g.removeAttribute("id");
  u.replaceWith(g);
});
document.querySelectorAll(".draw .mk").forEach((p) => p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1));

/* ---------- nav ---------- */
const nav = document.getElementById("nav");
const toggleNav = () => nav.classList.toggle("scrolled", window.scrollY > 30);
document.getElementById("navToggle").addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

/* ---------- reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const sibs = [...e.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
    e.target.style.transitionDelay = `${Math.min(Math.max(sibs.indexOf(e.target), 0), 4) * 110}ms`;
    e.target.classList.add("in");
    e.target.querySelectorAll(".draw").forEach((d) => d.classList.add("drawn"));
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
requestAnimationFrame(() => setTimeout(() => document.querySelector(".hero__mark").classList.add("drawn"), 250));

/* ---------- the thread: one stitched line weaving through the page ---------- */
const main = document.querySelector("main");
const svg = document.getElementById("thread");
const path = document.getElementById("threadPath");
const reveal = document.getElementById("threadReveal");
let total = 0, samples = [];

function buildThread() {
  const mRect = main.getBoundingClientRect();
  const W = main.clientWidth;
  const H = main.scrollHeight;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.style.height = H + "px";

  const pts = [...document.querySelectorAll("[data-knot]")].map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - mRect.left + r.width / 2, y: r.top - mRect.top + r.height / 2 };
  });
  if (pts.length < 2) return;

  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const dy = b.y - a.y;
    const sway = (i % 2 ? 1 : -1) * Math.min(W * 0.38, 420);
    d += ` C ${a.x + sway} ${a.y + dy * 0.45}, ${b.x - sway} ${b.y - dy * 0.55}, ${b.x} ${b.y}`;
  }
  path.setAttribute("d", d);
  reveal.setAttribute("d", d);
  total = path.getTotalLength();
  reveal.style.strokeDasharray = total;

  samples = [];
  for (let l = 0; l <= total; l += 20) samples.push([l, path.getPointAtLength(l).y]);
  samples.push([total, path.getPointAtLength(total).y]);
  drawThread();
}

function drawThread() {
  if (!total) return;
  const target = window.scrollY + window.innerHeight * 0.7 - main.offsetTop;
  let len = 0;
  for (const [l, y] of samples) { if (y <= target) len = l; else break; }
  reveal.style.strokeDashoffset = total - len;
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { toggleNav(); drawThread(); ticking = false; });
}, { passive: true });

let rt;
window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(buildThread, 150); });
window.addEventListener("load", buildThread);
document.fonts && document.fonts.ready.then(buildThread);
buildThread();
toggleNav();

document.getElementById("year").textContent = new Date().getFullYear();
