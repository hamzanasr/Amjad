/* ============================================================
   معرض الأعمال — لإضافة صورة لأي عمل:
   ضع الصورة داخل مجلد assets/work/ ثم أضف  image: "assets/work/اسم-الصورة.jpg"
   ============================================================ */
const WORKS = [
  {
    title: "وكالة مسج للتسويق والدعاية والإعلان",
    cat: "سوشيال ميديا · حملات إعلانية",
    desc: "تصاميم محتوى وحملات ترويجية متكاملة لعملاء الوكالة.",
    glyph: "مسج",
    bg: "linear-gradient(135deg,#4737fa,#11009e 60%,#0b0640)",
    link: "https://drive.google.com/drive/folders/1lKK-wy_MRDVElWmXaSPW-jf_8P9VSawu",
    wide: true,
  },
  {
    title: "مؤسسة ابتكار التميز للخدمات التجارية",
    cat: "هوية بصرية · محتوى",
    desc: "بناء حضور بصري متناسق عبر المنصات والمطبوعات.",
    glyph: "ابتكار",
    bg: "radial-gradient(120% 90% at 100% 0%,#ff8ad8 0%,#7a2cff 40%,#1d1270 85%)",
    link: "https://drive.google.com/drive/folders/1yJ13LwN2iqbB34Oig6zFyWq-HhQmlLNM",
    wide: true,
  },
  {
    title: "الفيديوهات الإعلانية",
    cat: "موشن جرافيك · After Effects",
    desc: "إعلانات قصيرة وفيديوهات ترويجية بحركة لافتة.",
    glyph: "▶",
    bg: "linear-gradient(160deg,#0b0640,#2a1bb8 70%,#8b80ff)",
    link: "https://drive.google.com/drive/folders/1vqfmQpS7kOC31s9xAPDa7kQaBjzXgRzA",
  },
  {
    title: "علامات الأزياء والعبايات",
    cat: "Fashion Branding",
    desc: "موناليزا، عباية كوين، وبرادو فاشن.",
    glyph: "Aa",
    bg: "linear-gradient(200deg,#f4f2ff,#c9c2ff 45%,#4737fa)",
    link: "https://www.behance.net/Amjadesigner",
    dark: true,
  },
  {
    title: "معرض الهويات على Behance",
    cat: "شعارات · هويات",
    desc: "مشاريع مختارة معروضة بالتفصيل.",
    glyph: "Bē",
    bg: "linear-gradient(135deg,#1769ff,#11009e 70%)",
    link: "https://www.behance.net/gallery/203986161/_",
  },
];

const arrow = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

document.getElementById("works").innerHTML = WORKS.map((w) => `
  <a class="work reveal ${w.wide ? "work--wide" : ""}" href="${w.link}" target="_blank" rel="noopener">
    <div class="work__art" style="background:${w.bg}">
      ${w.image ? `<img src="${w.image}" alt="${w.title}" loading="lazy">` : ""}
    </div>
    ${w.image ? "" : `<span class="work__glyph" style="color:${w.dark ? "rgba(17,0,158,.85)" : "rgba(255,255,255,.9)"}">${w.glyph}</span>`}
    <span class="work__go">${arrow}</span>
    <span class="work__cat">${w.cat}</span>
    <h3>${w.title}</h3>
    <p>${w.desc}</p>
  </a>`).join("");

/* ---------- nav ---------- */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
document.getElementById("navToggle").addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const sibs = [...e.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
    e.target.style.transitionDelay = `${Math.min(sibs.indexOf(e.target), 5) * 90}ms`;
    e.target.classList.add("in");
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- counters ---------- */
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll("[data-count]").forEach((el) => {
      const end = +el.dataset.count, t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    counterIO.unobserve(e.target);
  });
}, { threshold: 0.4 });
document.querySelectorAll(".stats").forEach((el) => counterIO.observe(el));

/* duplicate marquee content for a seamless loop */
const track = document.querySelector(".marquee__track");
track.innerHTML += track.innerHTML;

document.getElementById("year").textContent = new Date().getFullYear();
