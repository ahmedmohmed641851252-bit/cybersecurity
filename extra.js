// ===== Cyber Shield Academy: الإضافات =====
const btn = (ar, en, fn, c) => el("button", t(ar, en), c || "alt", fn);
const nav = (ar, en, f, c) => btn(ar, en, () => go(f), c);
const home = () => nav("لوحة التحكم", "Dashboard", chooser, "");
const Q = (ar, en, aAr, aEn, wAr, wEn) => ({ ar, en, a: [aAr, aEn], w: [wAr, wEn] });

function run(title, items, end, i = 0, score = 0) {
  if (i >= items.length) return end(score);
  const q = items[i];
  page(title); el("p", (i + 1) + " / " + items.length); el("div", L ? q.en : q.ar, "box");
  shuffle([[q.a[L], 1], [q.w[L], 0]]).forEach(o => el("button", o[0], "alt", () => go(() => run(title, items, end, i + 1, score + o[1]))));
}
function done(title, msg, back) { page(title); el("div", msg, "box"); nav("متابعة", "Continue", back, ""); }

// لوحة التحكم
chooser = function () {
  page(t("لوحة التحكم", "Dashboard")); pic("globe");
  el("p", t("أهلًا ", "Hello ") + me);
  const n = UNITS.filter((_, i) => S.done["u" + i]).length;
  el("p", t("تقدمك في الدروس: ", "Lesson progress: ") + n + " / " + UNITS.length);
  const m = el("meter"); m.max = UNITS.length; m.value = n;
  el("h2", t("اختر المسار", "Choose a path"));
  nav("📖 التعلم التقليدي", "📖 Classic learning", classic, "");
  nav("🎮 التعلم بالألعاب", "🎮 Learning with games", games, "");
  nav("🎬 مركز الوسائط", "🎬 Media center", media);
  nav("🧪 المختبرات الافتراضية", "🧪 Virtual labs", labs);
  nav("📝 التقويم والشهادة", "📝 Assessment and certificate", assess);
  nav("نتيجتي وشاراتي", "My results and badges", result);
  nav("⚙️ الإعدادات", "⚙️ Settings", settings);
  nav("❓ المساعدة", "❓ Help", help);
  nav("المراجع", "References", refs);
};

// الدروس: اختبار قصير لكل وحدة
const SHORT = [
  [Q("حماية البيانات من التغيير دون علمك تسمى؟", "Keeping data from being changed is called?", "السلامة", "Integrity", "التوافر", "Availability")],
  [QUIZ[0], QUIZ[4]], [QUIZ[1], QUIZ[5]], [QUIZ[2]]
];
const baseLesson = lesson;
lesson = function (i) {
  baseLesson(i);
  el("p", t(i < 2 ? "الدرس الأول: أساسيات الأمن السيبراني" : "الدرس الثاني: حماية البيانات والأجهزة", i < 2 ? "Lesson 1: Cybersecurity basics" : "Lesson 2: Protecting data and devices"));
  nav("اختبار قصير", "Short quiz", () => run(t("اختبار قصير", "Short quiz"), SHORT[i], s => done(t("النتيجة", "Score"), s + " / " + SHORT[i].length, classic)));
};

// مركز الوسائط: بطاقات مصورة مع قراءة صوتية
function media() {
  page(t("مركز الوسائط", "Media center"));
  UNITS.forEach((u, i) => {
    el("h2", L ? u.en : u.ar); pic(["lock", "hook", "key", "globe"][i]);
    btn("🔊 استمع", "🔊 Listen", () => {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      const s = new SpeechSynthesisUtterance(L ? u.tEn : u.tAr); s.lang = L ? "en-US" : "ar-SA"; speechSynthesis.speak(s);
    });
  });
  home();
}

// المختبرات الافتراضية
function labs() {
  page(t("المختبرات الافتراضية", "Virtual labs"));
  nav("مختبر فحص الروابط", "Link inspection lab", linkLab);
  nav("مختبر كلمات المرور", "Password lab", pass);
  nav("مختبر إعدادات الحماية", "Security settings lab", setLab);
  home();
}
function linkLab() {
  run(t("أي رابط آمن أكثر؟", "Which link is safer?"), [
    Q("رابط البنك", "Bank link", "https://mybank.example", "https://mybank.example", "http://mybank-login.win.example", "http://mybank-login.win.example"),
    Q("رابط المدرسة", "School link", "https://school.example/login", "https://school.example/login", "https://schoo1.example/login", "https://schoo1.example/login"),
    Q("رابط الجائزة", "Prize link", "أدخل للموقع الرسمي بنفسي", "Visit the official site myself", "أضغط رابط الرسالة", "Tap the message link")
  ], s => done(t("انتهى المختبر", "Lab complete"), s + " / 3", labs));
}
function setLab() {
  page(t("فعّل الحماية لهذا الجهاز الافتراضي", "Secure this virtual device"));
  const items = [["التحقق بخطوتين", "Two-step verification"], ["التحديث التلقائي", "Automatic updates"], ["قفل الشاشة", "Screen lock"], ["النسخ الاحتياطي", "Backup"]];
  const on = items.map(() => false), msg = el("p", "0 / 4");
  items.forEach((x, i) => { const b = el("button", "⬜ " + x[L], "alt", () => {
    on[i] = !on[i]; b.textContent = (on[i] ? "✅ " : "⬜ ") + x[L]; b.className = on[i] ? "good" : "alt";
    const n = on.filter(Boolean).length; msg.textContent = n + " / 4" + (n === 4 ? t(" الجهاز محمي!", " Device secured!") : "");
    if (n === 4) badge(t("مهندس الحماية", "Security engineer"));
  }); });
  nav("رجوع", "Back", labs, "");
}

// الألعاب الجديدة
const baseGames = games;
games = function () {
  baseGames();
  nav("🧩 المتاهة", "🧩 Maze", () => maze(0));
  nav("🏙️ حماية المدينة", "🏙️ Protect the city", city);
};
function maze(pos) {
  const BAD = [6, 8, 12, 16, 18], GOAL = 24;
  page(t("المتاهة: صل إلى 🏁 وتجنب 🦠", "Maze: reach 🏁, avoid 🦠"));
  const g = el("div", "", "grid");
  g.textContent = Array.from({ length: 25 }, (_, i) => i === pos ? "🛡️" : i === GOAL ? "🏁" : BAD.includes(i) ? "🦠" : "⬜").reduce((s, c, i) => s + c + (i % 5 === 4 ? "\n" : " "), "");
  g.setAttribute("dir", "ltr");
  if (pos === GOAL) { award("g_maze", 100); badge(t("عابر المتاهة", "Maze runner")); el("p", t("وصلت بأمان!", "You made it!"), "ok"); }
  else [["⬆️", -5, pos > 4], ["⬇️", 5, pos < 20], ["⬅️", -1, pos % 5 > 0], ["➡️", 1, pos % 5 < 4]].forEach(d =>
    el("button", d[0], "alt", () => { if (d[2]) { const p = pos + d[1]; go(() => maze(BAD.includes(p) ? 0 : p)); } }));
  nav("رجوع", "Back", games, "");
}
function city() {
  run(t("احمِ المدينة", "Protect the city"), [
    Q("🏥 المستشفى: ملفات المرضى مهددة بالفدية", "🏥 Hospital: ransomware threatens files", "نسخ احتياطي معزول", "Offline backup", "دفع المال فورًا", "Pay right away"),
    Q("🏫 المدرسة: رسائل تصيد للمعلمين", "🏫 School: phishing hits teachers", "تدريبهم والإبلاغ", "Train and report", "فتح كل الروابط", "Open every link"),
    Q("🏦 البنك: كلمات سر مسربة", "🏦 Bank: leaked passwords", "تغييرها وتفعيل خطوتين", "Change them, add two-step", "تركها كما هي", "Leave them"),
    Q("⚡ محطة الكهرباء: نظام قديم", "⚡ Power plant: outdated system", "تحديثه", "Update it", "تعطيل الحماية", "Disable security")
  ], s => { if (s === 4) { award("g_city", 100); badge(t("حامي المدينة", "City protector")); } done(t("المدينة", "The city"), t("المباني المحمية: ", "Buildings protected: ") + s + " / 4", games); });
}

// التقويم والشهادة
function assess() {
  page(t("التقويم", "Assessment"));
  nav("اختبار عملي", "Practical test", practical);
  nav("الاختبار النهائي", "Final test", () => quiz(false));
  nav("شهادة الإتمام", "Certificate", certificate);
  home();
}
function practical() {
  run(t("الاختبار العملي", "Practical test"), [
    Q("وصلك بريد بمرفق غير متوقع.", "An unexpected attachment arrives.", "أتأكد من المرسل أولًا", "Verify the sender first", "أفتحه", "Open it"),
    Q("تستخدم شبكة عامة وتريد الدفع.", "You are on public Wi-Fi and want to pay.", "أؤجل أو أستخدم بياناتي", "Wait or use mobile data", "أدفع الآن", "Pay now"),
    Q("وجدت فلاشة في الطريق.", "You find a USB stick.", "لا أوصلها بجهازي", "Don't plug it in", "أوصلها لأرى", "Plug it in"),
    Q("تطبيق مصباح يطلب جهات الاتصال.", "A flashlight app wants your contacts.", "أرفض", "Deny", "أوافق", "Allow")
  ], s => { S.practical = s * 25; save(); done(t("الاختبار العملي", "Practical test"), S.practical + "%", assess); });
}
function certificate() {
  page(t("شهادة الإتمام", "Certificate"));
  if (UNITS.every((_, i) => S.done["u" + i]) && S.practical >= 70 && S.post >= 70) {
    el("div", "🛡️ Cyber Shield Academy\n" + t("تشهد بأن ", "certifies that ") + me + t("\nأتم البرنامج بنجاح\n", "\ncompleted the program\n") + new Date().toLocaleDateString(L ? "en-GB" : "ar-EG"), "box cert");
    btn("طباعة", "Print", () => window.print(), "");
  } else el("div", t("للحصول على الشهادة: أنهِ الدروس الأربعة، وحقق 70% على الأقل في الاختبار العملي والنهائي.", "Finish all four lessons and score 70% or more on the practical and final tests."), "box");
  nav("رجوع", "Back", assess);
}

// الإعدادات والمساعدة
function settings() {
  page(t("الإعدادات", "Settings"));
  btn("تغيير اللغة", "Change language", () => document.getElementById("lang").onclick());
  btn("تكبير / تصغير الخط", "Toggle large text", () => { const s = document.body.style; s.fontSize = s.fontSize ? "" : "21px"; });
  btn("مسح تقدمي", "Reset my progress", () => { if (window.confirm(t("متأكد؟", "Sure?"))) { S = fresh(); save(); go(chooser); } });
  home();
}
function help() {
  page(t("المساعدة", "Help"));
  el("div", t("ابدأ بالدروس، ثم العب، ثم ادخل التقويم.\nنقاطك محفوظة على هذا المتصفح.\nزر اللغة وزر الخروج أعلى الصفحة.", "Start with lessons, then play, then take the assessment.\nProgress is saved in this browser.\nLanguage and log out are at the top."), "box");
  home();
}

// ===== مزايا إضافية =====
const TIPS = [
  ["لا تشارك رمز التحقق مع أي أحد.", "Never share a verification code."],
  ["افحص الرابط قبل الضغط عليه.", "Check a link before tapping."],
  ["حدّث هاتفك أولًا بأول.", "Keep your phone updated."],
  ["استخدم كلمة سر مختلفة لكل حساب.", "Use a different password per account."],
  ["خذ نسخة احتياطية من ملفاتك.", "Back up your files."]
];
const baseBoard = chooser;
chooser = function () {
  baseBoard();
  el("div", "💡 " + t("نصيحة اليوم: ", "Tip of the day: ") + TIPS[new Date().getDate() % TIPS.length][L], "box");
  nav("🚨 حسابي اتسرق!", "🚨 I've been hacked!", sos);
  nav("📚 قاموس المصطلحات", "📚 Glossary", glossary);
  nav("🔍 افحص أمانك", "🔍 Check your safety", check);
};
function sos() {
  page(t("ماذا تفعل لو اتسرق حسابك؟", "What to do if you are hacked"));
  el("div", t("1. غيّر كلمة السر من جهاز موثوق. لو لا تستطيع الدخول، استخدم استعادة الحساب من الموقع الرسمي.\n2. سجّل الخروج من كل الأجهزة.\n3. فعّل التحقق بخطوتين.\n4. راجع بريد وهاتف الاستعادة.\n5. حذّر أصدقاءك من أي رسائل باسمك.\n6. لو فيه ابتزاز أو مال: لا تدفع، احتفظ بالأدلة، وأخبر شخصًا تثق به والجهة المختصة.",
    "1. Change the password from a trusted device, or use official account recovery.\n2. Sign out of all devices.\n3. Turn on two-step verification.\n4. Check recovery email and phone.\n5. Warn friends about messages in your name.\n6. Blackmail or money: don't pay, keep evidence, tell someone you trust and the authorities."), "box");
  home();
}
function glossary() {
  page(t("قاموس المصطلحات", "Glossary"));
  const terms = [["التصيد (Phishing): خداعك برسالة أو موقع مزيف.", "Phishing: tricking you with a fake message or site."],
    ["الفدية (Ransomware): برنامج يقفل الملفات ويطلب مالًا.", "Ransomware: locks files and demands money."],
    ["الجدار الناري (Firewall): يصفّي الاتصالات.", "Firewall: filters connections."],
    ["التشفير (Encryption): تحويل البيانات لشكل لا يُقرأ بدون مفتاح.", "Encryption: scrambles data so it needs a key."],
    ["VPN: نفق مشفر لاتصالك.", "VPN: an encrypted tunnel for your connection."],
    ["الهندسة الاجتماعية: خداع الإنسان للحصول على معلومات.", "Social engineering: tricking people into giving information."]];
  const s = el("input"); s.placeholder = t("ابحث...", "Search...");
  const rows = terms.map(x => el("div", x[L], "box"));
  s.oninput = () => rows.forEach(r => r.style.display = r.textContent.toLowerCase().includes(s.value.trim().toLowerCase()) ? "" : "none");
  home();
}
function check() {
  page(t("افحص أمانك", "Check your safety"));
  const items = [["كلمات السر مختلفة لكل حساب", "Unique passwords"], ["التحقق بخطوتين مفعّل", "Two-step verification on"], ["جهازي محدّث", "Device updated"], ["قفل الشاشة مفعّل", "Screen lock on"], ["عندي نسخة احتياطية", "I have a backup"]];
  const on = items.map(() => false), msg = el("p", "0%");
  items.forEach((x, i) => { const b = el("button", "⬜ " + x[L], "alt", () => {
    on[i] = !on[i]; b.textContent = (on[i] ? "✅ " : "⬜ ") + x[L];
    const p = on.filter(Boolean).length * 20; msg.textContent = p + "% " + (p === 100 ? t("ممتاز!", "Excellent!") : t("أكمل الباقي", "Finish the rest"));
  }); });
  home();
}

// ===== محتوى وحدة المسارين =====
const MORE = [
 ["أهداف الأمن السيبراني: السرية، السلامة، التوافر، المساءلة.\nمجالاته: أمن الشبكات، الأنظمة، البيانات، التطبيقات، الحسابات والبريد، التوعية، إدارة الحوادث.", "Goals: confidentiality, integrity, availability, accountability.\nFields: network, system, data, application, account and email security, awareness, incident response."],
 ["حصان طروادة: برنامج يبدو مفيدًا ويخفي ضررًا.\nحجب الخدمة: إغراق موقع بالطلبات حتى يتعطل.", "Trojan: looks useful but hides harm.\nDenial of service: floods a site until it stops."],
 ["الأدوات: جدار ناري، مضاد فيروسات، تشفير، نسخ احتياطي، VPN، مصادقة ثنائية.\nكلمة المرور القوية: 12 حرفًا على الأقل، متنوعة، غير مكررة، بلا معلومات شخصية.", "Tools: firewall, antivirus, encryption, backup, VPN, two-step verification.\nStrong password: 12+ characters, mixed, not reused, no personal details."],
 ["Wi-Fi المنزل: غيّر كلمة المرور الافتراضية، استخدم WPA2 أو WPA3، أوقف WPS، حدّث الراوتر، اعمل شبكة للضيوف.\nالهاتف: قفل شاشة، متاجر رسمية، راجع الصلاحيات.", "Home Wi-Fi: change the default password, use WPA2 or WPA3, turn off WPS, update the router, add a guest network.\nPhone: screen lock, official stores, review permissions."]
];
UNITS.forEach((u, i) => { u.tAr += "\n" + MORE[i][0]; u.tEn += "\n" + MORE[i][1]; });

const moreGames = games;
games = function () {
  moreGames();
  nav("🗺️ خريطة التهديدات", "🗺️ Threat map", threatMap);
  nav("📶 حارس Wi-Fi", "📶 Wi-Fi guard", () => wifi(0));
  nav("📞 سيناريو الهندسة الاجتماعية", "📞 Social engineering scene", social);
};
function reward(key, ar, en) { award(key, 100); badge(t(ar, en)); }
function threatMap() {
  const q = (ar, en, a, b, c, d) => Q("ما الوقاية من: " + ar + "؟", "How to prevent " + en + "?", a, b, c, d);
  run(t("خريطة التهديدات", "Threat map"), [
    q("الفيروس", "a virus", "مضاد فيروسات", "Antivirus", "إيقاف التحديثات", "Stopping updates"),
    q("برنامج الفدية", "ransomware", "نسخ احتياطي", "Backup", "دفع المال", "Paying"),
    q("حصان طروادة", "a trojan", "التحميل من مصادر رسمية", "Official sources only", "تحميل النسخ المقرصنة", "Pirated copies"),
    q("الهندسة الاجتماعية", "social engineering", "عدم مشاركة رمز التحقق", "Never share codes", "الثقة بأي متصل", "Trusting any caller"),
    q("التصيد", "phishing", "التحقق من الرابط", "Check the link", "الرد بسرعة", "Replying fast"),
    q("حجب الخدمة", "denial of service", "خدمات صد الهجمات", "Attack protection services", "كلمة سر أقصر", "A shorter password")
  ], s => { if (s >= 5) reward("g_map", "حارس التهديدات", "Threat guard"); done(t("النتيجة", "Score"), s + " / 6", games); });
}
function wifi(n, order) {
  const steps = [["تغيير كلمة المرور الافتراضية", "Change the default password"], ["اختيار WPA2 أو WPA3", "Choose WPA2 or WPA3"], ["إيقاف WPS", "Turn off WPS"], ["تحديث الراوتر", "Update the router"], ["إنشاء شبكة للضيوف", "Create a guest network"]];
  order = order || shuffle([0, 1, 2, 3, 4]);
  page(t("رتّب خطوات حماية Wi-Fi", "Order the Wi-Fi steps"));
  el("div", steps.slice(0, n).map((x, i) => (i + 1) + ". " + x[L]).join("\n") || t("ابدأ بالخطوة الأولى", "Pick the first step"), "box");
  if (n === 5) { reward("g_wifi", "حامي Wi-Fi", "Wi-Fi protector"); el("p", t("أحسنت!", "Well done!"), "ok"); }
  const msg = el("p", "", "err");
  order.filter(i => i >= n).forEach(i => btn(steps[i][0], steps[i][1], () => { if (i === n) go(() => wifi(n + 1, order)); else msg.textContent = t("فيه خطوة قبلها.", "Another step comes first."); }));
  nav("رجوع", "Back", games, "");
}
function social() {
  run(t("اتصال من «موظف البنك»", "A call from the \"bank\""), [
    Q("📞 يقول: حسابك سيتوقف، أعطني رمز التحقق.", "📞 \"Your account will close. Read me the code.\"", "أغلق وأتصل بالبنك بنفسي", "Hang up and call the bank myself", "أعطيه الرمز", "Give the code"),
    Q("📱 يرسل رابطًا لتحديث بياناتك.", "📱 He sends a link to update your details.", "لا أفتحه", "Don't open it", "أكتب بياناتي", "Enter my details"),
    Q("🧾 ماذا تفعل بعد المكالمة؟", "🧾 What do you do after the call?", "أبلغ البنك وشخصًا أثق به", "Report it to the bank and someone I trust", "أتجاهل وأحذف الرقم فقط", "Just delete the number")
  ], s => { if (s === 3) reward("g_social", "حارس الوعي", "Awareness guard"); done(t("النتيجة", "Score"), s + " / 3", games); });
}

// أنشطة المسار التقليدي ومشروع الوحدة
const moreClassic = classic;
classic = function () {
  moreClassic();
  nav("✍️ النشاط الورقي والمشروع", "✍️ Worksheet and project", () => {
    page(t("النشاط والمشروع", "Worksheet and project"));
    el("div", t("ورقة العمل: لكل من (الفيروس، الفدية، حصان طروادة، الهندسة الاجتماعية، التصيد، حجب الخدمة) اكتب: التعريف، مثال، الوقاية.\n\nحالة: رسالة تطلب رمز التحقق. اكتب نوع الهجوم وعلامات الخطر والتصرف الصحيح.\n\nمشروع «دليل الحارس الرقمي»: مطوية فيها تعريف الأمن السيبراني، 3 تهديدات ووقايتها، 5 نصائح لكلمة المرور، حماية Wi-Fi، علامات التصيد.",
      "Worksheet: for virus, ransomware, trojan, social engineering, phishing and denial of service write: definition, example, prevention.\n\nCase: a message asks for your code. Name the attack, warning signs and correct action.\n\nProject \"Digital guard guide\": a leaflet with a definition, 3 threats and prevention, 5 password tips, Wi-Fi safety, phishing signs."), "box");
    btn("طباعة", "Print", () => window.print(), "");
    nav("رجوع", "Back", classic);
  });
};
