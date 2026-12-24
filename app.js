
// ===== الحالة العامة =====
let L = 0;            // 0 عربي، 1 إنجليزي
let me = null;        // اسم المستخدم الحالي
let S = null;         // بيانات المستخدم: نقاط، تقدم، شارات، اختبارات
const t = (ar, en) => (L ? en : ar);
const view = document.getElementById("view");

// ===== أدوات مساعدة =====
async function hash(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, "0")).join("");
}
const key = u => "cs:" + u;
function save() { if (me) localStorage.setItem("cs:data:" + me, JSON.stringify(S)); updateHeader(); }
function loadData(u) {
  try { return JSON.parse(localStorage.getItem("cs:data:" + u)) || fresh(); } catch (e) { return fresh(); }
}
const fresh = () => ({ pts: 0, done: {}, badges: [], pre: null, post: null });
function award(k, n) { if (!S.done[k]) { S.done[k] = 1; S.pts += n; save(); } }
function badge(name) { if (!S.badges.includes(name)) { S.badges.push(name); save(); } }
function el(tag, text, cls, fn) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  if (fn) e.onclick = fn;
  view.appendChild(e);
  return e;
}
function page(title) { view.innerHTML = ""; if (title) el("h1", title); window.scrollTo(0, 0); }
function shuffle(a) { return a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]); }
function updateHeader() {
  document.getElementById("pts").textContent = me ? t("النقاط: ", "Points: ") + S.pts : "Cyber Shield";
  document.getElementById("lang").textContent = L ? "العربية" : "English";
  const lo = document.getElementById("logout");
  lo.hidden = !me; lo.textContent = t("خروج", "Log out");
}
let current = login;
function go(f) { current = f; f(); updateHeader(); }

document.getElementById("lang").onclick = () => {
  L = 1 - L;
  document.documentElement.lang = L ? "en" : "ar";
  document.documentElement.dir = L ? "ltr" : "rtl";
  current();
};
document.getElementById("logout").onclick = () => { me = null; S = null; go(login); };

// ===== الصور (رسومات SVG داخل الكود) =====
const FRAME = "<defs><linearGradient id=\"g\" gradientUnits=\"userSpaceOnUse\" x1=\"60\" y1=\"20\" x2=\"260\" y2=\"170\"><stop offset=\"0\" stop-color=\"#5ff6ff\"/><stop offset=\"1\" stop-color=\"#1668e3\"/></linearGradient></defs><rect width=\"320\" height=\"180\" rx=\"16\" fill=\"#08182e\"/><circle cx=\"160\" cy=\"90\" r=\"85\" fill=\"#12395c\" opacity=\".55\"/><path d=\"M0 45h35l20 20M0 135h50l15-15M320 45h-35l-20 20M320 135h-50l-15-15\" fill=\"none\" stroke=\"#2a7fb8\" stroke-width=\"3\"/><g fill=\"#5ff6ff\"><circle cx=\"55\" cy=\"65\" r=\"4\"/><circle cx=\"65\" cy=\"120\" r=\"4\"/><circle cx=\"265\" cy=\"65\" r=\"4\"/><circle cx=\"255\" cy=\"120\" r=\"4\"/></g>";
const PICS = {
 "lock": "<g transform=\"translate(160 86) scale(1)\"><path d=\"M0-65L55-43V8C55 45 30 65 0 78C-30 65-55 45-55 8V-43Z\" fill=\"#0a1d35\" stroke=\"url(#g)\" stroke-width=\"7\" stroke-linejoin=\"round\"/></g><g transform=\"translate(160 82)\"><path d=\"M-17 0v-13a17 17 0 0134 0V0\" fill=\"none\" stroke=\"#eafcff\" stroke-width=\"9\"/><rect x=\"-27\" y=\"-3\" width=\"54\" height=\"42\" rx=\"8\" fill=\"url(#g)\"/><circle cy=\"14\" r=\"6\" fill=\"#06162b\"/><path d=\"M-3 16h6l3 14h-12z\" fill=\"#06162b\"/></g>",
 "book": "<path d=\"M160 58Q120 34 72 50v92q48-14 88 10 40-24 88-10V50q-48-16-88 8z\" fill=\"#0a1d35\" stroke=\"url(#g)\" stroke-width=\"6\" stroke-linejoin=\"round\"/><path d=\"M160 60v88M90 76q28-6 52 6M90 98q28-6 52 6M90 120q28-6 52 6M178 82q24-12 52-6\" fill=\"none\" stroke=\"#5ff6ff\" stroke-width=\"4\" stroke-linecap=\"round\"/><g transform=\"translate(205 116) scale(0.32)\"><path d=\"M0-65L55-43V8C55 45 30 65 0 78C-30 65-55 45-55 8V-43Z\" fill=\"#0a1d35\" stroke=\"url(#g)\" stroke-width=\"7\" stroke-linejoin=\"round\"/></g>",
 "game": "<path d=\"M110 55h100c40 0 55 85 30 95-18 7-32-25-45-28h-70c-13 3-27 35-45 28-25-10-10-95 30-95z\" fill=\"#0a1d35\" stroke=\"url(#g)\" stroke-width=\"6\"/><path d=\"M103 90h34M120 73v34\" stroke=\"#eafcff\" stroke-width=\"10\" stroke-linecap=\"round\"/><circle cx=\"196\" cy=\"80\" r=\"9\" fill=\"#ffc53d\"/><circle cx=\"216\" cy=\"99\" r=\"9\" fill=\"#5ff6ff\"/>",
 "hook": "<rect x=\"70\" y=\"65\" width=\"140\" height=\"90\" rx=\"10\" fill=\"#0a1d35\" stroke=\"url(#g)\" stroke-width=\"5\"/><path d=\"M72 70l68 50 68-50\" fill=\"none\" stroke=\"#5ff6ff\" stroke-width=\"5\"/><path d=\"M242 0v100a22 22 0 01-44 0l13 10\" fill=\"none\" stroke=\"#ff6b6b\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M105 22l26 44H79z\" fill=\"#ffc53d\"/><path d=\"M105 37v13M105 57v1\" stroke=\"#06162b\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
 "key": "<rect x=\"80\" y=\"35\" width=\"160\" height=\"110\" rx=\"10\" fill=\"#0a1d35\" stroke=\"url(#g)\" stroke-width=\"5\"/><circle cx=\"130\" cy=\"78\" r=\"18\" fill=\"none\" stroke=\"#ffc53d\" stroke-width=\"10\"/><path d=\"M148 78h62v20M188 78v15\" fill=\"none\" stroke=\"#ffc53d\" stroke-width=\"10\"/><g fill=\"#5ff6ff\"><circle cx=\"115\" cy=\"122\" r=\"6\"/><circle cx=\"145\" cy=\"122\" r=\"6\"/><circle cx=\"175\" cy=\"122\" r=\"6\"/><circle cx=\"205\" cy=\"122\" r=\"6\"/></g>",
 "globe": "<g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"5\"><circle cx=\"160\" cy=\"90\" r=\"66\"/><ellipse cx=\"160\" cy=\"90\" rx=\"30\" ry=\"66\"/><path d=\"M94 90h132M104 55h112M104 125h112\"/></g><g transform=\"translate(213 125) scale(0.5)\"><path d=\"M0-65L55-43V8C55 45 30 65 0 78C-30 65-55 45-55 8V-43Z\" fill=\"#0a1d35\" stroke=\"url(#g)\" stroke-width=\"7\" stroke-linejoin=\"round\"/></g><path d=\"M198 123l11 11 20-23\" fill=\"none\" stroke=\"#5ff6ff\" stroke-width=\"7\" stroke-linecap=\"round\"/>"
};
function pic(name) {
  const d = el("div", "", "pic");
  d.innerHTML = '<svg viewBox="0 0 320 180" aria-hidden="true">' + FRAME + PICS[name] + '</svg>';
}

// ===== 1. تسجيل الدخول =====
function login() {
  page("Cyber Shield Academy"); const img = el("img", "", "cover"); img.src = "cover.jpg"; img.alt = "Cyber Shield";
  el("p", t("تعلّم كيف تحمي نفسك على الإنترنت بالدروس والألعاب.", "Learn to protect yourself online with lessons and games."));
  const u = el("input"); u.placeholder = t("اسم المستخدم", "Username"); u.setAttribute("aria-label", "username"); u.autocomplete = "off";
  const p = el("input"); p.type = "password"; p.placeholder = t("كلمة السر", "Password"); p.setAttribute("aria-label", "password");
  const msg = el("p", "", "err"); msg.setAttribute("role", "alert");
  el("button", t("دخول", "Sign in"), "", async () => {
    const name = u.value.trim().toLowerCase();
    if (!name || !p.value) { msg.textContent = t("اكتب الاسم وكلمة السر.", "Enter username and password."); return; }
    let ok = false;
    if (name === ADMIN_USER) ok = p.value === ADMIN_PASS;
    else { const st = localStorage.getItem(key(name)); ok = !!st && st === await hash(name + ":" + p.value); }
    if (ok) { me = name; S = loadData(me); go(chooser); }
    else msg.textContent = t("الاسم أو كلمة السر غير صحيحة.", "Wrong username or password.");
  });
  el("button", t("إنشاء حساب جديد", "Create account"), "alt", async () => {
    const name = u.value.trim().toLowerCase();
    if (!name || p.value.length < 6) { msg.textContent = t("اسم وكلمة سر من 6 أحرف على الأقل.", "Username and a 6+ character password."); return; }
    if (name === ADMIN_USER || localStorage.getItem(key(name))) { msg.textContent = t("هذا الاسم مستخدم.", "That name is taken."); return; }
    localStorage.setItem(key(name), await hash(name + ":" + p.value));
    me = name; S = fresh(); save(); go(chooser);
  });
  el("p", t("نسخة تعليمية: لا تستخدم كلمة سر حقيقية من حساباتك.", "Learning version: don't use a real password from your accounts."));
}

// ===== 2. اختيار المسار =====
function chooser() {
  page(t("اختر طريقة التعلم", "Choose how to learn")); pic("globe");
  el("p", t("أهلًا ", "Hello ") + me);
  el("button", t("📖 التعلم التقليدي: دروس مكتوبة وأنشطة", "📖 Classic learning: written lessons"), "", () => go(classic));
  el("button", t("🎮 التعلم بالألعاب التعليمية", "🎮 Learning with games"), "", () => go(games));
  el("button", t("نتيجتي وشاراتي", "My results and badges"), "alt", () => go(result));
  el("button", t("الاختبار النهائي", "Final test"), "alt", () => go(() => quiz(false)));
  el("button", t("المراجع", "References"), "alt", () => go(refs));
}
const menu = () => chooser();

// مسار التعلم التقليدي
function classic() {
  page(t("التعلم التقليدي", "Classic learning")); pic("book");
  UNITS.forEach((u, i) => el("button", (S.done["u" + i] ? "✓ " : "") + (L ? u.en : u.ar), "alt", () => go(() => lesson(i))));
  el("button", t("تغيير طريقة التعلم", "Change learning mode"), "", () => go(chooser));
}

// ===== 3. الوحدات =====
function units() { classic(); return;
  page(t("الوحدات التعليمية", "Lessons"));
  UNITS.forEach((u, i) => el("button", (S.done["u" + i] ? "✓ " : "") + (L ? u.en : u.ar), "alt", () => go(() => lesson(i))));
  el("button", t("رجوع", "Back"), "", () => go(menu));
}
function lesson(i) {
  const u = UNITS[i];
  page(L ? u.en : u.ar); pic(["lock", "hook", "key", "globe"][i]);
  el("div", L ? u.tEn : u.tAr, "box");
  el("button", t("أنهيت الدرس", "Mark as done"), "", () => {
    award("u" + i, 50);
    if (UNITS.every((_, j) => S.done["u" + j])) badge(t("متعلم مجتهد", "Diligent learner"));
    go(classic);
  });
  el("button", t("رجوع", "Back"), "alt", () => go(classic));
}

// ===== 4. الألعاب =====
function games() {
  page(t("الألعاب", "Games")); pic("game");
  const g = [
    [t("صيد المحتال", "Catch the scammer"), () => phish(0, 0)],
    [t("اصنع كلمة مرور قوية", "Build a strong password"), pass],
    [t("اهزم الفيروس", "Beat the virus"), () => virus(0, 0)],
    [t("السحب والإفلات", "Match threat to defense"), pairs],
    [t("عجلة الأمن السيبراني", "Cyber wheel"), wheel],
    [t("الهروب من الاختراق", "Escape the hack"), () => escape(0)]
  ];
  g.forEach(x => el("button", x[0], "alt", () => go(x[1])));
  el("button", t("تغيير طريقة التعلم", "Change learning mode"), "", () => go(chooser));
}

// لعبة جاهزة لأسئلة اختيار من متعدد
function mcq(items, i, score, o) {
  if (i >= items.length) {
    page(t("انتهت اللعبة", "Game over"));
    el("div", t("نتيجتك: ", "Your score: ") + score + " / " + items.length, "box");
    if (score === items.length) { award(o.key, 100); if (o.badge) badge(o.badge); }
    else if (score >= Math.ceil(items.length * 0.8)) { award(o.key, 100); }
    el("button", t("الألعاب", "Games"), "", () => go(games));
    return;
  }
  const q = items[i];
  page(o.title);
  el("p", (i + 1) + " / " + items.length);
  el("div", L ? q.en : q.ar, "box");
  let done = false;
  const opts = shuffle([[q.a[L], 1], [q.w[L], 0]]);
  opts.forEach(op => {
    const b = el("button", op[0], "alt", () => {
      if (done) return; done = true;
      b.className = op[1] ? "good" : "bad";
      if (op[1]) { S.pts += 10; save(); }
      const fb = el("p", op[1] ? t("صحيح ✓", "Correct ✓") : t("غير صحيح", "Not quite"), op[1] ? "ok" : "err");
      fb.setAttribute("role", "status");
      el("button", t("التالي", "Next"), "", () => go(() => mcq(items, i + 1, score + op[1], o)));
    });
  });
}

// لعبة: صيد المحتال
function phish(i, score) {
  if (i >= MSGS.length) {
    page(t("انتهت اللعبة", "Game over"));
    el("div", t("نتيجتك: ", "Your score: ") + score + " / " + MSGS.length, "box");
    if (score >= 4) { award("g_phish", 100); badge(t("كاشف المحتالين", "Scam spotter")); }
    el("button", t("الألعاب", "Games"), "", () => go(games));
    return;
  }
  const m = MSGS[i];
  page(t("هل هذه رسالة احتيال؟", "Is this a scam?"));
  el("p", (i + 1) + " / " + MSGS.length);
  el("div", L ? m.en : m.ar, "box");
  let done = false;
  const ans = a => {
    if (done) return; done = true;
    const ok = a === m.scam;
    if (ok) { S.pts += 10; save(); }
    el("p", (ok ? t("صحيح ✓ ", "Correct ✓ ") : t("غير صحيح. ", "Not quite. ")) + (L ? m.wEn : m.wAr), ok ? "ok" : "err").setAttribute("role", "status");
    el("button", t("التالي", "Next"), "", () => go(() => phish(i + 1, score + (ok ? 1 : 0))));
  };
  el("button", t("احتيال", "Scam"), "bad", () => ans(1));
  el("button", t("آمنة", "Safe"), "good", () => ans(0));
}

// لعبة: كلمة المرور
function pass() {
  page(t("اصنع كلمة مرور قوية", "Build a strong password"));
  el("p", t("اكتب كلمة تجريبية وليست كلمة مرورك الحقيقية.", "Type a made-up one, never your real password."));
  const inp = el("input"); inp.setAttribute("dir", "ltr"); inp.autocomplete = "off"; inp.setAttribute("aria-label", "practice password");
  const m = el("meter"); m.min = 0; m.max = 4; m.value = 0;
  const r = el("p"); r.setAttribute("role", "status");
  inp.oninput = () => {
    const s = inp.value;
    const c = [
      [s.length >= 12, t("12 حرفًا على الأقل", "12+ characters")],
      [/[a-z]/.test(s) && /[A-Z]/.test(s), t("حروف كبيرة وصغيرة", "Upper and lower case")],
      [/\d/.test(s), t("رقم", "A number")],
      [/[^A-Za-z0-9]/.test(s), t("رمز", "A symbol")]
    ];
    const n = c.filter(x => x[0]).length;
    m.value = n;
    r.textContent = c.map(x => (x[0] ? "✓ " : "○ ") + x[1]).join("  |  ");
    if (n === 4) { award("g_pass", 100); badge(t("حارس كلمات المرور", "Password guardian")); }
  };
  el("button", t("رجوع", "Back"), "", () => go(games));
}

// لعبة: اهزم الفيروس
function virus(i, score) { mcq(VIRUS, i, score, { title: t("اهزم الفيروس", "Beat the virus"), key: "g_virus", badge: t("قاهر الفيروسات", "Virus crusher") }); }

// لعبة: السحب والإفلات (بالضغط حتى تعمل على الهاتف)
function pairs() {
  page(t("اربط كل خطر بوسيلة الحماية", "Match each threat to its defense"));
  el("p", t("اضغط الخطر ثم اضغط الحل المناسب.", "Tap a threat, then tap its defense."));
  let pick = null, matched = 0;
  const left = shuffle(PAIRS.map((p, i) => ({ i, txt: L ? p.en : p.ar })));
  const right = shuffle(PAIRS.map((p, i) => ({ i, txt: L ? p.ansEn : p.ansAr })));
  const lb = [], rb = [];
  const status = el("p", ""); status.setAttribute("role", "status");
  left.forEach(x => { const b = el("button", x.txt, "alt", () => { pick = x; lb.forEach(k => k.style.outline = ""); b.style.outline = "3px solid #ffc53d"; }); b._x = x; lb.push(b); });
  right.forEach(x => rb.push(Object.assign(el("button", x.txt, "alt", function () {
    if (!pick) { status.textContent = t("اختر الخطر أولًا.", "Pick a threat first."); return; }
    if (pick.i === x.i) {
      this.className = "good"; this.disabled = true;
      lb.find(b => b._x === pick).className = "good"; lb.find(b => b._x === pick).disabled = true;
      S.pts += 10; save(); matched++; pick = null; status.textContent = t("صحيح ✓", "Correct ✓");
      if (matched === PAIRS.length) { award("g_pairs", 100); badge(t("خبير الحماية", "Defense expert")); status.textContent = t("أحسنت! أنهيت اللعبة.", "Well done! Game complete."); }
    } else status.textContent = t("غير صحيح، جرّب مرة أخرى.", "Not quite, try again.");
  }), { _x: x })));
  el("button", t("رجوع", "Back"), "", () => go(games));
}

// لعبة: عجلة الأمن السيبراني
function wheel() {
  page(t("عجلة الأمن السيبراني", "Cyber wheel"));
  el("p", t("دوّر العجلة وأجب عن سؤال عشوائي.", "Spin the wheel and answer a random question."));
  el("button", t("دوّر 🎡", "Spin 🎡"), "", () => {
    const q = QUIZ[Math.floor(Math.random() * QUIZ.length)];
    page(t("عجلة الأمن السيبراني", "Cyber wheel"));
    el("div", L ? q.en : q.ar, "box");
    let done = false;
    shuffle([[q.a[L], 1], [q.w[L], 0]]).forEach(op => {
      const b = el("button", op[0], "alt", () => {
        if (done) return; done = true;
        b.className = op[1] ? "good" : "bad";
        if (op[1]) { S.pts += 10; save(); award("g_wheel", 100); }
        el("p", op[1] ? t("صحيح ✓", "Correct ✓") : t("غير صحيح", "Not quite"), op[1] ? "ok" : "err").setAttribute("role", "status");
        el("button", t("دوّر مرة أخرى", "Spin again"), "", () => go(wheel));
        el("button", t("الألعاب", "Games"), "alt", () => go(games));
      });
    });
  });
  el("button", t("رجوع", "Back"), "alt", () => go(games));
}

// لعبة: الهروب من الاختراق
function escape(i) { mcq(ESCAPE, i, 0, { title: t("الهروب من الاختراق", "Escape the hack"), key: "g_escape", badge: t("الهارب من الاختراق", "Hack escaper") }); }

// ===== 5. الاختبار القبلي والنهائي =====
function quiz(isPre, i = 0, score = 0, order) {
  order = order || shuffle(QUIZ.slice(0, 4));
  if (i >= order.length) {
    const pct = Math.round(score * 100 / order.length);
    if (isPre) S.pre = pct; else { S.post = pct; if (pct >= 80 && UNITS.every((_, j) => S.done["u" + j])) badge(t("درع سيبراني", "Cyber shield")); }
    save();
    go(isPre ? chooser : result);
    return;
  }
  const q = order[i];
  page(isPre ? t("الاختبار القبلي", "Pre-test") : t("الاختبار النهائي", "Final test"));
  el("p", (i + 1) + " / " + order.length);
  el("div", L ? q.en : q.ar, "box");
  shuffle([[q.a[L], 1], [q.w[L], 0]]).forEach(op =>
    el("button", op[0], "alt", () => { if (!isPre && op[1]) { S.pts += 10; save(); } go(() => quiz(isPre, i + 1, score + op[1], order)); }));
}

// ===== 6. النتيجة =====
function result() {
  page(t("نتيجتي", "My results"));
  el("div", t("الاختبار النهائي: ", "Final test: ") + (S.post === null ? t("لم يُجرَ", "Not taken") : S.post + "%"), "box");
  const units = UNITS.filter((_, j) => S.done["u" + j]).length;
  const games = ["g_phish", "g_pass", "g_virus", "g_pairs", "g_wheel", "g_escape", "g_maze", "g_city"].filter(k => S.done[k]).length;
  el("div", t("الوحدات المكتملة: ", "Lessons done: ") + units + " / " + UNITS.length + "\n" + t("الألعاب المكتملة: ", "Games done: ") + games + " / 8\n" + t("النقاط: ", "Points: ") + S.pts, "box");
  const b = el("p", S.badges.length ? "" : t("لا شارات بعد. أكمل الدروس والألعاب.", "No badges yet. Finish lessons and games."));
  S.badges.forEach(x => { const s = document.createElement("span"); s.className = "badge"; s.textContent = "🏅 " + x; b.appendChild(s); });
  el("button", t("رجوع", "Back"), "", () => go(menu));
}

// ===== 7. المراجع =====
function refs() {
  page(t("المراجع", "References"));
  el("div", t("الهيئة الوطنية للأمن السيبراني (أو الجهة المختصة في بلدك)\nالمعهد الوطني للمعايير والتقنية NIST\nوكالة الأمن السيبراني CISA\nمنظمة OWASP", "National cybersecurity authority of your country\nNIST\nCISA\nOWASP"), "box");
  el("button", t("رجوع", "Back"), "", () => go(menu));
}

// ===== تشغيل =====
go(login);
