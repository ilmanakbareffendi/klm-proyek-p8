(() => {
  const m = document,
    G = m.documentElement,
    g = Math.random,
    T = (t, o = m) => o.querySelector(t),
    S = (t, o = m) => [...o.querySelectorAll(t)],
    U = (t) => t[(g() * t.length) | 0],
    X = matchMedia("(prefers-reduced-motion: reduce)").matches,
    mt = "cubic-bezier(.22,1,.36,1)",
    vt =
      "M12 1.8l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17l-6.1 3.4 1.4-6.8L2.2 8.9l6.9-.8z",
    st = (t) =>
      `<svg viewBox="0 0 24 24"><path d="${vt}" fill="${t}" stroke="#1d1b2e" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    j = [
      "#ffc83d",
      "#2f6bff",
      "#e8553a",
      "#4ade80",
      "#6d4aff",
      "#d63a83",
      "#0e8f86",
    ],
    gt = [
      "a",
      "b",
      "c",
      "d",
      "e",
      "cv",
      "folder",
      "play",
      "poster",
      "phone",
      "team",
      "upload",
    ],
    xt = T("link[rel=stylesheet]").href.split("assets/")[0] + "assets/",
    J = (t, o) => {
      try {
        return o === void 0
          ? JSON.parse(localStorage.getItem(t)) || {}
          : localStorage.setItem(t, JSON.stringify(o));
      } catch {
        return {};
      }
    },
    H = (t) => (
      t.addEventListener("animationend", () => t.remove(), { once: !0 }),
      t
    );
  let at;
  const K = () =>
    at ||
    (at = m.body.appendChild(
      Object.assign(m.createElement("div"), { className: "fxs" }),
    ));
  function bt(t, o, n = 7) {
    if (X) return;
    const a = m.createDocumentFragment();
    for (let c = 0; c < n; c++) {
      const e = m.createElement("i"),
        r = (c / n) * 6.283 + g() * 0.6,
        i = 38 + g() * 44;
      ((e.className = "st"),
        (e.style.cssText = `left:${t}px;top:${o}px;--x:${(Math.cos(r) * i) | 0}px;--y:${(Math.sin(r) * i) | 0}px;--r:${(g() * 200 - 100) | 0}deg`),
        (e.innerHTML = st(U(j))),
        a.append(H(e)));
    }
    K().append(a);
  }
  (m.addEventListener("click", (t) => {
    const o = t.target;
    for (const c of S("details.lvm[open]")) c.contains(o) || (c.open = !1);
    const n = o.closest("[data-copy]");
    (n &&
      navigator.clipboard?.writeText(n.dataset.copy).then(() => {
        const c = n.textContent;
        ((n.textContent = "Tersalin \u2713"),
          setTimeout(() => (n.textContent = c), 1600));
      }),
      o.closest(".btn:not(.start),.nl,.lvp,.chip,.copy,.lvl,.replay,.item") &&
        t.clientX &&
        bt(t.clientX, t.clientY));
  }),
    m.addEventListener("keydown", (t) => {
      if (t.key === "Escape")
        for (const o of S("details.lvm[open]")) o.open = !1;
    }));
  const it = new IntersectionObserver(
      (t) => {
        for (const o of t)
          if (o.isIntersecting) {
            const n = o.target;
            ((n.style.transitionDelay = (n.dataset.d || 0) * 70 + "ms"),
              n.classList.add("in"),
              it.unobserve(n));
          }
      },
      { rootMargin: "0px 0px -8% 0px" },
    ),
    V = S(".toc a");
  if (V.length) {
    const t = new IntersectionObserver(
      (o) => {
        for (const n of o)
          if (n.isIntersecting)
            for (const a of V)
              a.classList.toggle("on", a.hash === "#" + n.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    for (const o of V) {
      const n = m.getElementById(o.hash.slice(1));
      n && t.observe(n);
    }
  }
  const yt = [
      // hanya opacity: animasi transform membuat teks di sekitarnya ikut dipindah lapisan
      { opacity: 0.35 },
      { opacity: 1 },
    ],
    lt = S("[data-deadline]").map((t) => ({
      g: t.closest("#gate"),
      c: t.closest(".dlc"),
      t: Date.parse(t.dataset.deadline),
      b: Object.fromEntries(S("[data-u]", t).map((o) => [o.dataset.u, o])),
    }));
  let Z;
  function Q() {
    clearTimeout(Z);
    const t = Date.now();
    for (const o of lt) {
      if (o.g && o.g.classList.contains("go")) continue;
      const n = Math.max(0, ((o.t - t) / 1e3) | 0);
      // kartu kelas yang batasnya sudah lewat diberi tanda "ditutup"
      o.c && o.c.classList.toggle("over", n === 0);
      const
        a = {
          d: (n / 86400) | 0,
          h: ((n / 3600) | 0) % 24,
          m: ((n / 60) | 0) % 60,
          s: n % 60,
        };
      for (const c in a) {
        const e = o.b[c],
          r = (a[c] < 10 ? "0" : "") + a[c];
        e &&
          e.textContent !== r &&
          ((e.textContent = r),
          o.live &&
            !X &&
            !(o.c && o.c.classList.contains("dim")) &&
            e.animate(yt, { duration: 450, easing: mt }));
      }
      o.live = 1;
    }
    m.hidden || (Z = setTimeout(Q, 1e3 - (Date.now() % 1e3) + 8));
  }
  lt.length &&
    (Q(),
    m.addEventListener("visibilitychange", () =>
      m.hidden ? clearTimeout(Z) : Q(),
    ));
  const B = T(".quest");
  if (B) {
    const t = "ap17-" + B.dataset.level,
      o = J(t),
      n = S("input", B),
      a = T(".prog i", B),
      c = T(".prog b", B),
      e = () => {
        let l = 0;
        for (const h of n) l += h.checked = !!o[h.name];
        return (
          a.style.setProperty("--w", l / n.length),
          (c.textContent = l * 20 + " XP"),
          l
        );
      },
      r = (l, h) => {
        if (!!o[l] === h) return;
        ((o[l] = h), J(t, o));
        const u = e();
        if (!h || X) return;
        const p = T(`input[name=${l}]`, B)
            .closest("label")
            .getBoundingClientRect(),
          s = m.createElement("b");
        ((s.className = "xp"),
          (s.textContent = "+20 XP"),
          (s.style.cssText = `left:${p.right - 44}px;top:${p.top}px`),
          K().append(H(s)),
          u === n.length && Tt());
      };
    e();
    for (const l of n) l.addEventListener("change", () => r(l.name, l.checked));
    for (const l of S("[data-quest]"))
      l.addEventListener("click", () => r(l.dataset.quest, !0));
    const i = T("video");
    i &&
      i.addEventListener("timeupdate", function l() {
        i.duration &&
          i.currentTime > i.duration * 0.9 &&
          (r("video", !0), i.removeEventListener("timeupdate", l));
      });
  }
  function Tt() {
    const t = m.createDocumentFragment(),
      o = m.createElement("div");
    ((o.className = "stamp"),
      (o.innerHTML = "MISI<br>SELESAI \u2605"),
      t.append(H(o)));
    for (let n = 0; n < 36; n++) {
      const a = m.createElement("i");
      ((a.className = "cf"),
        (a.style.cssText = `left:${g() * 100}vw;background:${U(j)};animation-duration:${1.6 + g() * 1.4}s;animation-delay:${g() * 0.4}s`),
        t.append(H(a)));
    }
    K().append(t);
  }
  for (const t of S(".lvl[data-level]")) {
    const o = Object.values(J("ap17-" + t.dataset.level)).filter(
        Boolean,
      ).length,
      n = T("[data-prog]", t);
    o >= 5
      ? (t.classList.add("done"), (n.textContent = "Selesai \u2713"))
      : o && (n.textContent = o + "/5 misi \u25B6");
  }
  const Et =
      "img,svg,video,.btn,.chip,.pill,.count,.dlc,.mini,.phone,.screen,.card,.fact,.ktab,input",
    Mt = ["#ffe28a", "#ffc83d", "#f7b52c", "#fff4c9", "#e8a20c"],
    z = new Set();
  let tt = 0;
  function St(t, o, n, a) {
    const c = (a * 5) | 0,
      e = c,
      r = e * 0.6,
      i = Math.min(devicePixelRatio || 1, 2),
      l = m.createElement("canvas");
    ((l.width = c * i),
      (l.height = e * i),
      (l.style.cssText = `left:${o - c / 2}px;top:${n - r}px;width:${c}px;height:${e}px`),
      t.append(l));
    const h = l.getContext("2d"),
      u = [],
      p = a < 32 ? 30 : 46;
    h.scale(i, i);
    for (let s = 0; s < p; s++) {
      const f = g() * 6.283,
        d = Math.sqrt(g()) * a * 0.45,
        v = 10 + g() * 34;
      u.push({
        x: c / 2 + Math.cos(f) * d,
        y: r + Math.sin(f) * d,
        vx: Math.cos(f) * v + 8,
        vy: Math.sin(f) * v - 6,
        l: -g() * 0.12,
        L: 0.7 + g() * 0.8,
        z: 0.9 + g() * 1.9,
        c: U(Mt),
      });
    }
    (z.add({ c: l, g: h, ps: u, W: c, H: e }),
      tt || (tt = requestAnimationFrame(rt)));
  }
  function rt(t) {
    for (const o of z) {
      const n = o.p ? Math.min(0.05, (t - o.p) / 1e3) : 0.016;
      o.p = t;
      const a = o.g;
      a.clearRect(0, 0, o.W, o.H);
      let c = 0;
      for (const e of o.ps) {
        if (((e.l += n), e.l > e.L || (c++, e.l < 0))) continue;
        ((e.vx *= 0.955),
          (e.vy = e.vy * 0.955 - 30 * n),
          (e.x += e.vx * n),
          (e.y += e.vy * n));
        const r = 1 - e.l / e.L,
          i = e.z * (0.5 + 0.5 * r);
        ((a.globalAlpha = r * r),
          (a.fillStyle = e.c),
          a.fillRect(e.x, e.y, i, i));
      }
      c || (o.c.remove(), z.delete(o));
    }
    tt = z.size ? requestAnimationFrame(rt) : 0;
  }
  const wt = new IntersectionObserver((t) => {
      for (const o of t) o.target._p.on = o.isIntersecting;
    }),
    At = new ResizeObserver((t) => {
      for (const o of t) o.target._p.reset();
    });
  function Lt(t) {
    const o = m.createElement("div");
    ((o.className = "fxl"),
      o.setAttribute("aria-hidden", "true"),
      t.prepend(o));
    const n = (t._p = { on: !1, list: [], rects: null, w: 0, h: 0 });
    n.reset = () => {
      n.rects = null;
      for (const i of n.list) (clearTimeout(i.k), i.e.remove());
      n.list = [];
    };
    function a() {
      const i = o.getBoundingClientRect(),
        l = i.width < 700 ? 14 : 28,
        h = [],
        u = m.createRange();
      ((n.w = i.width), (n.h = i.height));
      const p = (f) =>
          f.width &&
          h.push([
            f.left - i.left - l,
            f.top - i.top - l,
            f.right - i.left + l,
            f.bottom - i.top + l,
          ]),
        s = m.createTreeWalker(t, 4, {
          acceptNode: (f) => (f.data.trim() && !o.contains(f) ? 1 : 2),
        });
      for (let f; (f = s.nextNode());) {
        u.selectNodeContents(f);
        for (const d of u.getClientRects()) p(d);
      }
      for (const f of S(Et, t)) o.contains(f) || p(f.getBoundingClientRect());
      n.rects = h;
    }
    function c(i) {
      for (let l = 0; l < 30; l++) {
        const h = 8 + g() * (n.w - i - 16),
          u = 8 + g() * (n.h - i - 16),
          p = h + i,
          s = u + i;
        if (
          !n.rects.some((f) => h < f[2] && p > f[0] && u < f[3] && s > f[1]) &&
          !n.list.some(
            (f) => Math.abs(f.x - h) < i + 56 && Math.abs(f.y - u) < i + 56,
          )
        )
          return [h | 0, u | 0];
      }
    }
    function e() {
      n.rects || a();
      const i = n.w < 700,
        l = i ? (24 + g() * 8) | 0 : (34 + g() * 16) | 0,
        h = c(l);
      if (!h) return;
      const u = m.createElement("i"),
        p = { x: h[0], y: h[1], s: l, e: u };
      ((u.className = "pt in"),
        (u.style.cssText = `--s:${l}px;--p:translate(${h[0]}px,${h[1]}px);--r:${(g() * 40 - 20) | 0}deg;--b:${(-g() * 2.6).toFixed(2)}s`),
        (u.innerHTML =
          g() < 0.4
            ? st(U(j))
            : `<img src="${xt}ic/${U(gt)}.svg" alt="" width="68" height="68">`),
        o.append(u),
        n.list.push(p),
        (p.k = setTimeout(() => r(p), 3200 + g() * 3200)));
    }
    function r(i) {
      if (!n.on || m.hidden) {
        i.k = setTimeout(() => r(i), 1200);
        return;
      }
      ((i.e.className = "pt pop"),
        setTimeout(() => St(o, i.x + i.s / 2, i.y + i.s / 2, i.s), 130),
        i.e.addEventListener(
          "animationend",
          () => {
            i.e.remove();
            const l = n.list.indexOf(i);
            l > -1 && n.list.splice(l, 1);
          },
          { once: !0 },
        ));
    }
    ((function i() {
      (setTimeout(i, 1100 + g() * 1300),
        n.on && !m.hidden && n.list.length < (n.w && n.w < 700 ? 3 : 7) && e());
    })(),
      wt.observe(t),
      At.observe(t));
  }
  function ct() {
    for (const t of S(".rv")) it.observe(t);
    if (!X) for (const t of S(".hero,.lhead,.ihero")) Lt(t);
  } /* Intro START, alternatif D (CEDC Motion System): tombol ditekan, kamera masuk ke segitiga play, kilat putih,
   beranda digambar sebagai sketsa lalu terisi dari kiri, coretan spidol melingkari hitung mundur. Digambar on twos (12 gambar per detik). */
  const ip = (t, a, b) => (t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a)),
    iei = (x) => x * x * x,
    ieio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    ilr = (a, b, k) => a + (b - a) * k,
    i1 = (v) => Math.round(v * 10) / 10;
  function irng(s) {
    s >>>= 0;
    return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  }
  function ijl(x1, y1, x2, y2, sd, am = 2.2) {
    const r = irng(sd);
    let d = `M${i1(x1)} ${i1(y1)}`;
    for (let i = 1; i <= 8; i++) {
      const k = i / 8;
      d += ` L${i1(x1 + (x2 - x1) * k + (r() - 0.5) * am)} ${i1(y1 + (y2 - y1) * k + (r() - 0.5) * am)}`;
    }
    return d;
  }
  function irr(x, y, w, h, q, sd) {
    q = Math.min(q, w / 2, h / 2);
    const L = (a, b, c, e, s) => ijl(a, b, c, e, s).replace("M", "L");
    return (
      ijl(x + q, y, x + w - q, y, sd) +
      ` Q${i1(x + w)} ${i1(y)} ${i1(x + w)} ${i1(y + q)}` +
      L(x + w, y + q, x + w, y + h - q, sd + 1) +
      ` Q${i1(x + w)} ${i1(y + h)} ${i1(x + w - q)} ${i1(y + h)}` +
      L(x + w - q, y + h, x + q, y + h, sd + 2) +
      ` Q${i1(x)} ${i1(y + h)} ${i1(x)} ${i1(y + h - q)}` +
      L(x, y + h - q, x, y + q, sd + 3) +
      ` Q${i1(x)} ${i1(y)} ${i1(x + q)} ${i1(y)}`
    );
  }
  function iloop(cx, cy, rx, ry, tu, sd) {
    const r = irng(sd),
      a0 = r() * 6,
      a1 = r() * 6;
    let d = "";
    for (let i = 0; i <= 140; i++) {
      const a = -2.2 + (tu * 6.2832 * i) / 140,
        k =
          1 +
          0.035 * Math.sin(a * 3 + a0) +
          0.02 * Math.sin(a * 7 + a1) +
          (0.03 * i) / 140;
      d +=
        (i ? "L" : "M") +
        i1(cx + rx * k * Math.cos(a)) +
        " " +
        i1(cy + ry * k * Math.sin(a));
    }
    return d;
  }
  function kt(gate) {
    const W = innerWidth,
      H = innerHeight,
      big = W > 600,
      paper = T(".paper", gate),
      btn = T(".start", gate),
      app = T("#app"),
      NS = "http://www.w3.org/2000/svg";
    btn.style.animation = "none";
    const b = btn.getBoundingClientRect(),
      fs = parseFloat(getComputedStyle(btn).fontSize);
    G.classList.replace("gating", "reveal"); // beranda sudah tampil di balik gerbang, animasi masuknya selesai di belakang
    const st = m.createElement("div");
    st.id = "stage";
    st.innerHTML = `<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}"><defs><pattern id="ipd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1.2" fill="rgba(29,27,46,.08)"/></pattern>
<filter id="iboil" filterUnits="userSpaceOnUse" x="-20" y="-20" width="${W + 40}" height="${H + 40}"><feTurbulence type="fractalNoise" baseFrequency="${big ? 0.03 : 0.045}" numOctaves="2" seed="1"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>
<clipPath id="iwm"><path/></clipPath></defs>
<g class="ib" style="display:none"><rect x="${b.left + 4}" y="${b.top + 4}" width="${b.width}" height="${b.height}" rx="18" fill="#1d1b2e"/><rect x="${b.left + 1}" y="${b.top + 1}" width="${b.width - 2}" height="${b.height - 2}" rx="17" fill="#e8553a" stroke="#1d1b2e" stroke-width="2"/><text x="${b.left + b.width / 2}" y="${b.top + b.height / 2 + fs * 0.36}" text-anchor="middle" font-family="P" font-weight="700" font-size="${fs}" fill="#fff">START ▶</text></g>
<g class="ic" clip-path="url(#iwm)" style="display:none"><rect width="${W}" height="${H}" fill="#fbf8f1"/><rect width="${W}" height="${H}" fill="url(#ipd)"/><g class="isk" fill="none" stroke="#1d1b2e" stroke-width="${big ? 2.6 : 2}" stroke-linecap="round" stroke-linejoin="round"></g></g>
<rect class="ifl" width="${W}" height="${H}" fill="#fff" style="display:none"/><path class="imk" fill="none" stroke="#e8553a" stroke-width="${big ? 5.5 : 4}" stroke-linecap="round" style="display:none"/></svg>`;
    m.body.append(st);
    const ib = T(".ib", st),
      tx = T("text", ib),
      ic = T(".ic", st),
      isk = T(".isk", st),
      ifl = T(".ifl", st),
      imk = T(".imk", st),
      wm = T("#iwm path", st),
      [tb, dm] = S("#iboil>*", st);
    let px = b.left + b.width * 0.82,
      py = b.top + b.height / 2;
    try {
      const e = tx.getExtentOfChar(6);
      px = e.x + e.width * 0.42;
      py = e.y + e.height * 0.5;
    } catch {}
    let SK = null,
      MK = 0;
    function measure() {
      // ukur beranda asli untuk sketsa dan coretan
      const it = [],
        R = (e) => {
          const r = e.getBoundingClientRect();
          return [r.left, r.top, r.width, r.height];
        },
        Q = (s) =>
          S(s, app)
            .filter((e) => {
              const r = e.getBoundingClientRect();
              return r.width > 0 && r.top < H && r.bottom > 0;
            })
            .map(R),
        rg = m.createRange();
      const lines = (e, g) => {
        if (!e) return [];
        rg.selectNodeContents(e);
        const by = {};
        for (const r of rg.getClientRects())
          (by[Math.round(r.top / g)] || (by[Math.round(r.top / g)] = [])).push(
            r,
          );
        return Object.values(by).map((a) => {
          const x = Math.min(...a.map((r) => r.left)),
            y = Math.min(...a.map((r) => r.top));
          return [
            x,
            y,
            Math.max(...a.map((r) => r.right)) - x,
            Math.max(...a.map((r) => r.bottom)) - y,
          ];
        });
      };
      const hud = T(".hud", app);
      if (hud) {
        const y = hud.getBoundingClientRect().bottom;
        it.push([ijl(0, y, W, y, 3, 2), y]);
      }
      Q(".brand .logo").forEach((r, i) => it.push([irr(...r, 9, 7 + i), r[1]]));
      Q(".nav .nl,.nav .lvp,.replay").forEach((r, i) =>
        it.push([irr(...r, 8, 20 + i * 4), r[1]]),
      );
      Q(".hero .pill").forEach((r, i) =>
        it.push([irr(...r, r[3] / 2, 60 + i), r[1]]),
      );
      lines(T(".hero .h1", app), 10).forEach((r, i) =>
        it.push([
          irr(r[0], r[1] + r[3] * 0.12, r[2], r[3] * 0.76, 10, 80 + i * 4),
          r[1],
        ]),
      );
      lines(T(".hero .lead", app), 8).forEach((r, i) =>
        it.push([
          ijl(
            r[0],
            r[1] + r[3] * 0.62,
            r[0] + r[2],
            r[1] + r[3] * 0.62,
            120 + i,
            2.5,
          ),
          r[1],
        ]),
      );
      const cu = Q(".hero .count .u");
      Q(".hero .dlc").forEach((r, i) =>
        it.push([irr(...r, 16, 240 + i * 4), r[1]]),
      );
      cu.forEach((r, i) => it.push([irr(...r, 8, 150 + i * 4), r[1]]));
      Q(".hero .chip").forEach((r, i) =>
        it.push([irr(...r, r[3] / 2, 180 + i * 4), r[1]]),
      );
      Q(".hero .btns .btn").forEach((r, i) =>
        it.push([irr(...r, 12, 210 + i * 4), r[1]]),
      );
      SK = it
        .filter((a) => a[1] < H)
        .map(([d, y]) => {
          const e = m.createElementNS(NS, "path");
          e.setAttribute("d", d);
          isk.append(e);
          const l = e.getTotalLength();
          e.style.strokeDasharray = l + " " + l;
          e.style.strokeDashoffset = l;
          return { e, l, y };
        });
      const dl = Q(".hero .dl2")[0],
        box = dl
          ? dl
          : cu.length === 4
            ? [cu[0][0], cu[0][1], cu[3][0] + cu[3][2] - cu[0][0], cu[0][3]]
            : null;
      if (box) {
        const x0 = box[0],
          x1 = box[0] + box[2],
          y0 = box[1],
          y1 = box[1] + box[3];
        if (y1 < H - 12) {
          imk.setAttribute(
            "d",
            iloop(
              (x0 + x1) / 2,
              (y0 + y1) / 2 - 2,
              (x1 - x0) / 2 + (big ? 46 : 22),
              (y1 - y0) / 2 + (big ? 16 : 14),
              1.08,
              11,
            ),
          );
          MK = imk.getTotalLength();
          imk.style.strokeDasharray = MK + " " + MK;
        }
      }
    }
    const BK = [
        [1, 3],
        [1.15, 5],
        [2.3, 4],
        [2.6, 0],
        [2.65, 3],
        [3, 2],
        [3.2, 0],
      ],
      boil = (t) => {
        if (t <= BK[0][0]) return BK[0][1];
        for (let i = 1; i < BK.length; i++) {
          const [a, va] = BK[i - 1],
            [c, vc] = BK[i];
          if (t <= c) return va + (vc - va) * ieio(ip(t, a, c));
        }
        return 0;
      };
    const END = 3.75,
      sMax = big ? 120 : 95,
      C = [W / 2, H / 2];
    function draw(t) {
      // 1. tombol ditekan: tiga gambar kunci
      btn.style.transform =
        t < 1 / 12
          ? "translate(3px,3px) scale(1.05,.86)"
          : t < 2 / 12
            ? "translate(1px,1px) scale(.97,1.06)"
            : "";
      btn.style.boxShadow =
        t < 1 / 12
          ? "1px 1px 0 #1d1b2e"
          : t < 2 / 12
            ? "3px 3px 0 #1d1b2e"
            : "";
      // 2. kamera masuk ke segitiga play
      if (t >= 0.2 && t < 1) {
        const k = ip(t, 0.2, 1.05),
          z = ieio(k),
          s = Math.exp(Math.log(sMax) * (iei(k) * 0.35 + ieio(k) * 0.65)),
          tr = `translate(${i1(ilr(px, C[0], z))}px,${i1(ilr(py, C[1], z))}px) scale(${s.toFixed(3)}) translate(${-px}px,${-py}px)`;
        paper.style.transformOrigin = "0 0";
        paper.style.transform = tr;
        ib.setAttribute("transform", tr.replace(/px/g, ""));
        ib.style.display = "";
        btn.style.visibility = "hidden";
      } else ib.style.display = "none";
      if (t < 1) return;
      // 3. kilat putih, kertas, sketsa beranda
      gate.style.visibility = "hidden";
      SK || measure();
      ifl.style.display = t < 1.35 ? "" : "none";
      ifl.style.opacity = t < 1.17 ? 1 : 0.5;
      tb.setAttribute("seed", 1 + (Math.floor(t * 12) % 4));
      dm.setAttribute("scale", boil(t).toFixed(2));
      for (const s of SK) {
        const a = 1.04 + (s.y / H) * 0.55;
        s.e.style.strokeDashoffset = s.l * (1 - ieio(ip(t, a, a + 0.38)));
      }
      // 4. beranda terisi dari kiri dengan tepi cair
      const kw = ieio(ip(t, 1.95, 2.55));
      if (kw < 1) {
        ic.style.display = "";
        if (kw <= 0) wm.setAttribute("d", `M-20 -20H${W + 20}V${H + 20}H-20Z`);
        else {
          const A = W * 0.018,
            X = -A * 3 + kw * (W + A * 6);
          let d = `M${W + 20} -20L${i1(X)} -20`;
          for (let y = -20; y <= H + 20; y += 12)
            d += `L${i1(X + A * Math.sin((y / H) * 8.17 + t * 6) + A * 0.5 * Math.sin((y / H) * 19.48 - t * 8))} ${y}`;
          wm.setAttribute("d", d + `L${W + 20} ${H + 20}Z`);
        }
      } else ic.style.display = "none";
      // 5. coretan spidol melingkari hitung mundur
      if (MK && t >= 2.6) {
        imk.style.display = "";
        imk.style.strokeDashoffset = MK * (1 - ieio(ip(t, 2.6, 3.05)));
        imk.style.opacity = t < 3.45 ? 1 : t < 3.6 ? 0.6 : 0.3;
      }
    }
    let t0 = 0,
      last = -1;
    draw(0);
    requestAnimationFrame(function f(now) {
      t0 || (t0 = now);
      const T0 = (now - t0) / 1e3;
      if (T0 >= END) {
        st.remove();
        gate.remove();
        ht();
        return;
      }
      const t = Math.floor(T0 * 12 + 1e-6) / 12;
      if (t !== last) {
        last = t;
        draw(t);
      }
      requestAnimationFrame(f);
    });
  }
  const R = T("#gate");
  R && G.classList.contains("gating")
    ? (R.addEventListener("touchmove", (t) => t.preventDefault(), {
        passive: !1,
      }),
      T(".start", R).addEventListener("click", Rt, { once: !0 }))
    : (R && R.remove(), ct());
  function ht() {
    (G.classList.remove("gating", "reveal"), G.classList.add("nogate"), ct());
  }
  function Rt() {
    try {
      sessionStorage.setItem("ap17-gate", "1");
    } catch {}
    if (
      (/intro=1/.test(location.search) &&
        history.replaceState(null, "", location.pathname + location.hash),
      scrollTo(0, 0),
      R.classList.add("go"),
      X)
    ) {
      (R.remove(), ht());
      return;
    }
    kt(R);
  }
})();
(() => {
  const T = [...document.querySelectorAll(".ktab")];
  if (!T.length) return;
  const sel = (id, save) => {
    for (const b of T) {
      const on = b.id === "tab-" + id;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
    }
    for (const c of document.querySelectorAll(".dlc[data-kelas]"))
      c.classList.toggle("dim", c.dataset.kelas !== id);
    if (save) {
      history.replaceState(null, "", "#" + id);
      try {
        localStorage.setItem("ap17-kelas", id);
      } catch {}
    }
  };
  T.forEach((b, i) => {
    b.addEventListener("click", () => sel(b.id.slice(4), 1));
    b.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const n = T[(i + (e.key === "ArrowRight" ? 1 : T.length - 1)) % T.length];
      n.focus();
      n.click();
    });
  });
  let h = location.hash.slice(1);
  if (h !== "pagi" && h !== "malam") {
    try {
      h = localStorage.getItem("ap17-kelas");
    } catch {}
  }
  sel(h === "malam" ? "malam" : "pagi", 0);
  addEventListener("hashchange", () => {
    const x = location.hash.slice(1);
    if (x === "pagi" || x === "malam") sel(x, 0);
  });
})();
