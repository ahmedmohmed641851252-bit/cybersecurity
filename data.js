// المحتوى كله هنا: عدّل الدروس والأسئلة من هذا الملف
// بيانات الدخول (ظاهرة في الكود، للعرض فقط)
const ADMIN_USER = "ahmed";
const ADMIN_PASS = "123654";

const UNITS = [
 {ar:"مقدمة في الأمن السيبراني", en:"Introduction to cybersecurity",
  tAr:"الأمن السيبراني هو حماية الأجهزة والشبكات والبيانات من الاختراق.\nأركانه ثلاثة: السرية، والسلامة، والتوافر.\nالسرية: لا يرى بياناتك إلا من تسمح له.\nالسلامة: لا يغيّرها أحد دون علمك.\nالتوافر: تقدر تصل لها وقت ما تحتاجها.",
  tEn:"Cybersecurity protects devices, networks and data from attacks.\nIts three pillars: confidentiality, integrity, availability.\nConfidentiality: only people you allow can see your data.\nIntegrity: nobody changes it without you knowing.\nAvailability: you can reach it when you need it."},
 {ar:"التهديدات الإلكترونية", en:"Online threats",
  tAr:"التصيد: رسائل أو مواقع مزيفة لسرقة بياناتك.\nالفيروسات: برامج خبيثة تضر جهازك.\nالفدية: تقفل ملفاتك وتطلب مالًا لفتحها.\nالهندسة الاجتماعية: خداع الشخص نفسه بدل اختراق الجهاز.",
  tEn:"Phishing: fake messages or sites that steal your data.\nViruses: malicious programs that harm your device.\nRansomware: locks your files and demands money.\nSocial engineering: tricking the person instead of hacking the device."},
 {ar:"وسائل الحماية", en:"Protection methods",
  tAr:"استخدم كلمة مرور طويلة ومختلفة لكل حساب.\nفعّل التحقق بخطوتين.\nحدّث جهازك وتطبيقاتك أولًا بأول.\nاحتفظ بنسخة احتياطية من ملفاتك المهمة.",
  tEn:"Use a long, different password for every account.\nTurn on two-step verification.\nKeep your device and apps updated.\nKeep a backup of your important files."},
 {ar:"الاستخدام الآمن للإنترنت", en:"Safe internet use",
  tAr:"لا تشارك رمز التحقق مع أي شخص أبدًا.\nافحص الرابط قبل الضغط عليه.\nاحذر الشبكات العامة عند إدخال بيانات مهمة.\nلو تعرضت للتنمر أو الابتزاز، أخبر شخصًا تثق به فورًا.",
  tEn:"Never share a verification code with anyone.\nCheck a link before you tap it.\nBe careful with public Wi-Fi.\nIf you face bullying or blackmail, tell someone you trust right away."}
];

// أسئلة الاختبارين وعجلة الأمن: a = الإجابة الصحيحة، w = الخاطئة
const QUIZ = [
 {ar:"ما هو التصيد؟", en:"What is phishing?", a:["رسائل مزيفة لسرقة البيانات","Fake messages that steal data"], w:["برنامج لتسريع الجهاز","A tool that speeds up devices"]},
 {ar:"أي كلمة مرور أقوى؟", en:"Which password is stronger?", a:["Nile!Cat7-Lamp","Nile!Cat7-Lamp"], w:["12345678","12345678"]},
 {ar:"شخص يطلب منك رمز التحقق، ماذا تفعل؟", en:"Someone asks for your verification code. You…", a:["أرفض وأبلغ","Refuse and report"], w:["أرسله له","Send it"]},
 {ar:"لماذا نحدّث الأجهزة؟", en:"Why update devices?", a:["لسد الثغرات الأمنية","To fix security holes"], w:["لتغيير الألوان فقط","Only to change colors"]},
 {ar:"ماذا تفعل ببرنامج الفدية؟", en:"What does ransomware do?", a:["يقفل ملفاتك ويطلب مالًا","Locks your files and demands money"], w:["يحذف الإعلانات","Removes ads"]},
 {ar:"ما فائدة التحقق بخطوتين؟", en:"What is two-step verification for?", a:["حماية الحساب حتى لو سُرقت كلمة السر","Protects the account even if the password leaks"], w:["تسريع الدخول","Faster login"]}
];

// رسائل لعبة صيد المحتال: scam=1 يعني احتيال
const MSGS = [
 {ar:"مبروك! ربحت هاتفًا. أدخل بيانات بطاقتك خلال ساعة: win-prize.example", en:"You won a phone! Enter your card details within an hour: win-prize.example", scam:1, wAr:"استعجال وجائزة وطلب بيانات البطاقة.", wEn:"Urgency, a prize and a request for card details."},
 {ar:"تذكير من معلمك: موعد تسليم الواجب يوم الأحد.", en:"Reminder from your teacher: homework is due Sunday.", scam:0, wAr:"لا يطلب بيانات ولا رابطًا.", wEn:"No data or link requested."},
 {ar:"أنا صديقك، أرسل لي رمز التحقق الذي وصلك الآن.", en:"It's your friend, send me the code you just got.", scam:1, wAr:"رمز التحقق لا يُشارك أبدًا.", wEn:"A verification code is never shared."},
 {ar:"بنكك: حسابك موقوف. اضغط هنا لتأكيد كلمة السر: bank-check.example", en:"Your bank: account suspended. Tap to confirm your password: bank-check.example", scam:1, wAr:"البنوك لا تطلب كلمة السر برابط.", wEn:"Banks never ask for your password through a link."},
 {ar:"تم تحديث جدول الحصص في موقع المدرسة الرسمي.", en:"The timetable was updated on the official school site.", scam:0, wAr:"إشعار عادي بلا طلب بيانات.", wEn:"Normal notice with no data request."}
];

// لعبة الفيروس: كل سؤال له خيارات
const VIRUS = [
 {ar:"ظهرت نافذة تقول: جهازك مصاب، حمّل هذا البرنامج فورًا!", en:"A pop-up says: your device is infected, download this now!", a:["أغلقها ولا أحمّل","Close it, don't download"], w:["أحمّله بسرعة","Download it fast"]},
 {ar:"وصلك ملف مرفق من شخص لا تعرفه.", en:"You got an attachment from a stranger.", a:["أحذفه","Delete it"], w:["أفتحه لأرى","Open it to see"]},
 {ar:"جهازك أصبح بطيئًا جدًا وتظهر إعلانات غريبة.", en:"Your device is slow and shows odd ads.", a:["أفحصه ببرنامج حماية","Scan with security software"], w:["أتجاهل الأمر","Ignore it"]}
];

// لعبة السحب والإفلات: خطر مع وسيلة الحماية
const PAIRS = [
 {ar:"التصيد", en:"Phishing", ansAr:"لا أضغط على الروابط المشبوهة", ansEn:"Don't tap suspicious links"},
 {ar:"سرقة كلمة السر", en:"Stolen password", ansAr:"التحقق بخطوتين", ansEn:"Two-step verification"},
 {ar:"الفدية", en:"Ransomware", ansAr:"نسخة احتياطية", ansEn:"Backup copy"},
 {ar:"الثغرات", en:"Security holes", ansAr:"تحديث الجهاز", ansEn:"Update the device"}
];

// لعبة الهروب من الاختراق: ألغاز متتابعة
const ESCAPE = [
 {ar:"الباب الأول: أي رمز يجب ألا تشاركه أبدًا؟", en:"Door 1: which code must you never share?", a:["رمز التحقق","Verification code"], w:["اسم المدرسة","School name"]},
 {ar:"الباب الثاني: أي رابط أأمن؟", en:"Door 2: which link is safer?", a:["https://school.example","https://school.example"], w:["http://school-login.example","http://school-login.example"]},
 {ar:"الباب الثالث: ما أفضل رد على رسالة ابتزاز؟", en:"Door 3: best reply to a blackmail message?", a:["لا أرد وأخبر شخصًا أثق به","Don't reply, tell someone I trust"], w:["أرسل ما يطلبونه","Send what they ask"]}
];
