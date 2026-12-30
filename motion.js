// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Play along, hit the wrong key, the neighbour wakes, knocks and then sings
  const TN = [0, 2, 4, 2, 3, 1, 5, 4, 2, 0, 3, 5, 1, 2, 4, 5], ns = $("nt");
  function scene(p) {
    const f = p * 34, i = Math.floor(f) % 16, u = f % 1, bad = p > 0.24 && p < 0.5 && [3, 7, 11, 15].includes(i), all = bad, k = all ? 6 : TN[i], n = p > 0.76, dn = Math.sin(Math.min(1, u * 1.6) * Math.PI);
    for (let j = 0; j < 7; j++) { $("k" + j).setAttribute("fill", j === k && dn > 0.3 ? (all ? "#ff5a3c" : "#8fe3c8") : j === 6 && p > 0.24 ? "#ffa08e" : "#fff"); $("k" + j).setAttribute("transform", `translate(0 ${j === k ? dn * 8 : 0})`); } $("hn").setAttribute("transform", `translate(${-15 + k * 90 + 26} ${556 + dn * 16})`);
    const wk = part(p, 0.4, 0.5), kn = p > 0.5 && p < 0.76 ? Math.abs(Math.sin(p * 150)) : 0; $("nb").setAttribute("transform", wk < 1 ? `translate(${190 - wk * 20} ${290 - wk * 0}) rotate(${(1 - wk) * -0} 0 0) translate(0 ${(1 - wk) * 66})` : `translate(200 ${290 - (n ? Math.abs(Math.sin(p * 110)) * 18 : 0)})`); $("bd").style.opacity = 1;
    $("mo").setAttribute("d", n ? `M-9-146Q0-${122 + Math.sin(p * 200) * 8} 9-146Q0-152-9-146` : wk > 0.5 ? "M-12-138Q0-150 12-138" : "M-8-142H8"); $("am").setAttribute("d", n ? "M-40-100L-76-140M40-100L76-140" : p < 0.26 ? "M-40-100L-54-50M40-100L54-50" : wk < 1 ? "M-40-96L-44-150M40-96L44-150" : "M40-100L84-90M-40-100L-20-60"); $("br").style.opacity = wk >= 1 && !n ? 1 : 0; $("br").setAttribute("transform", `translate(292 ${236 - kn * 40})`); $("cr").style.opacity = p > 0.56 ? 1 : 0;
    let s = ""; for (let j = 0; j < 4; j++) { const q = (u + j) / 4, bx = 80 + k * 80 - j * 40, col = bad && j === 0 ? "#e0432a" : "#7b3ff2"; s += `<text x="${bx}" y="${430 - q * 90}" font-size="${40 + j * 4}" fill="${col}" opacity="${1 - q}">♪</text>`; if (n) s += `<text x="${270 + j * 40}" y="${150 - q * 90}" font-size="44" fill="#1f1b2e" opacity="${1 - q}">♫</text>`; } ns.innerHTML = s;
  }
  const AT = [0, 0.24, 0.5, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
