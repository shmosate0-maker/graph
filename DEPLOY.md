# رفع المشروع على GitHub و Vercel

## 1. ربط المشروع بـ GitHub

### إنشاء مستودع جديد على GitHub

1. ادخل إلى [github.com](https://github.com) وسجّل الدخول.
2. اضغط **New** (أو **+** → **New repository**).
3. اختر اسم المستودع، مثلاً: `graphic-designer-portfolio`.
4. اختر **Public**.
5. **لا** تضف README أو .gitignore (المشروع فيهما مسبقاً).
6. اضغط **Create repository**.

### ربط المشروع المحلي ورفع الكود

شغّل الأوامر التالية في الطرفية (بداخل مجلد المشروع)، واستبدل `YOUR_USERNAME` باسم مستخدمك على GitHub و`REPO_NAME` باسم المستودع:

```bash
cd "/Users/aliqassim/Desktop/portfo design"

# إضافة المستودع البعيد (عدّل الرابط حسب مستخدمك والمستودع)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# رفع الفرع main
git branch -M main
git push -u origin main
```

مثال إذا كان اسم المستخدم `aliqassim` والمستودع `graphic-designer-portfolio`:

```bash
git remote add origin https://github.com/aliqassim/graphic-designer-portfolio.git
git branch -M main
git push -u origin main
```

---

## 2. النشر على Vercel

### الطريقة الأولى: من خلال الموقع (مُفضّلة)

1. ادخل إلى [vercel.com](https://vercel.com) وسجّل الدخول (يفضل بحساب GitHub).
2. اضغط **Add New…** → **Project**.
3. اختر المستودع `graphic-designer-portfolio` (أو الاسم الذي أنشأته).
4. Vercel يكتشف تلقائياً أنه مشروع Next.js — اضغط **Deploy**.
5. انتظر حتى ينتهي البناء، ثم ستظهر لك رابط الموقع مثل:  
   `https://graphic-designer-portfolio-xxx.vercel.app`

### الطريقة الثانية: من الطرفية (Vercel CLI)

```bash
# تثبيت Vercel CLI مرة واحدة
npm i -g vercel

# من داخل مجلد المشروع
cd "/Users/aliqassim/Desktop/portfo design"
vercel
```

اتبع التعليمات (تسجيل الدخول، ربط المشروع، تأكيد الإعدادات). بعدها يمكنك استخدام `vercel --prod` للنشر على الإنتاج.

---

## تحديثات لاحقة

بعد أي تعديل على المشروع:

```bash
git add .
git commit -m "وصف التعديل"
git push
```

إذا كان المشروع مربوطاً بـ Vercel عبر GitHub، كل `git push` سيُطلق بناء ونشر تلقائي للموقع.
