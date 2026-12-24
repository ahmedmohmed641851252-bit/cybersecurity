// نسخة للتعلم فقط: الحسابات محفوظة في المتصفح، لا تستخدم كلمة سر حقيقية
const user = document.getElementById('user');
const pass = document.getElementById('pass');
const msg = document.getElementById('msg');

// إنشاء حساب جديد
document.getElementById('register').onclick = () => {
  const name = user.value.trim();
  if (!name || pass.value.length < 6) {
    msg.textContent = 'اكتب اسمًا وكلمة سر من 6 أحرف على الأقل';
  } else if (localStorage.getItem('user:' + name)) {
    msg.textContent = 'الاسم مستخدم من قبل';
  } else {
    localStorage.setItem('user:' + name, pass.value);
    msg.textContent = 'تم إنشاء الحساب، اضغط دخول';
  }
};

// تسجيل الدخول
document.getElementById('login').onclick = () => {
  const saved = localStorage.getItem('user:' + user.value.trim());
  if (saved && saved === pass.value) {
    msg.textContent = 'أهلًا ' + user.value.trim() + '، تم تسجيل الدخول';
  } else {
    msg.textContent = 'اسم المستخدم أو كلمة السر غير صحيحة';
  }
};
