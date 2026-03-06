# زايلو (Xylo) - منصة مقالات اجتماعية

<div align="center">
  <img src="public/logo.svg" alt="Xylo Logo" width="120" height="120">
  
  <h3>منصة مقالات اجتماعية مع نظام Micro-tipping</h3>
  
  [![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
  [![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
  [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-PostgreSQL-336791?style=flat-square&logo=postgresql)](https://www.postgresql.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
</div>

---

## 📖 نظرة عامة

**زايلو** هي منصة مقالات اجتماعية تدمج بين جودة المحتوى المكتوب ونظام دعم مالي لحظي وتفاعلي (Micro-tipping) مشابه لتطبيق TikTok، ولكن مخصص للمقالات والنصوص فقط.

### المميزات الرئيسية

- ✍️ **نشر المقالات**: كتابة ونشر مقالات في مختلف الفئات
- 🎁 **الهدايا الافتراضية**: إرسال هدايا للكتّاب كتقدير لجهودهم
- 💰 **المحفظة الرقمية**: شراء عملات وإدارة الأرباح
- 💎 **سحب الأرباح**: تحويل الألماس إلى أموال حقيقية
- 🔐 **تحقق KYC**: نظام تحقق من الهوية للكتّاب
- 📊 **لوحة تحكم المسؤول**: إدارة كاملة للمنصة

---

## 🗄️ هيكل قاعدة البيانات

### الجداول الرئيسية

| الجدول | الوصف |
|--------|-------|
| `users` | المستخدمين (القراء، الكتّاب، المسؤولين) |
| `articles` | المقالات |
| `categories` | الفئات والتصنيفات |
| `wallets` | المحافظ الرقمية |
| `transactions` | المعاملات المالية |
| `gifts` | الهدايا الافتراضية |
| `article_gifts` | الهدايا المرسلة للمقالات |
| `kyc_verifications` | طلبات التحقق من الهوية |
| `payout_requests` | طلبات سحب الأرباح |
| `reports` | البلاغات |
| `platform_settings` | إعدادات المنصة |

---

## 🔌 API Endpoints

### المصادقة والمستخدمين
```
POST   /api/auth/register     # تسجيل مستخدم جديد
POST   /api/auth/login        # تسجيل الدخول
POST   /api/auth/logout       # تسجيل الخروج
GET    /api/auth/me           # الحصول على المستخدم الحالي
```

### المقالات
```
GET    /api/articles          # قائمة المقالات (مع pagination)
POST   /api/articles          # إنشاء مقال جديد
GET    /api/articles/[slug]   # مقال واحد
PUT    /api/articles/[id]     # تحديث مقال
DELETE /api/articles/[id]     # حذف مقال
```

### المحافظ والعملات
```
GET    /api/wallet            # رصيد المحفظة
POST   /api/wallet/purchase-coins  # شراء عملات عبر Stripe
POST   /api/wallet/tip        # إرسال هدية لكاتب
POST   /api/wallet/request-payout  # طلب سحب أرباح
```

### الهدايا
```
GET    /api/gifts             # قائمة الهدايا المتاحة
```

### التحقق (KYC)
```
POST   /api/kyc/submit        # إرسال طلب تحقق
GET    /api/kyc/status        # حالة التحقق
```

### البلاغات
```
POST   /api/reports           # إرسال بلاغ
GET    /api/reports           # قائمة بلاغات المستخدم
```

### لوحة تحكم المسؤول
```
GET    /api/admin/users       # إدارة المستخدمين
PUT    /api/admin/users/[id]/suspend  # إيقاف مستخدم
GET    /api/admin/articles    # إدارة المقالات
PUT    /api/admin/articles/[id]/approve  # موافقة على مقال
GET    /api/admin/kyc         # طلبات التحقق
PUT    /api/admin/kyc/[id]/approve  # موافقة على KYC
GET    /api/admin/payouts     # طلبات السحب
PUT    /api/admin/payouts/[id]/process  # معالجة سحب
GET    /api/admin/reports     # قائمة البلاغات
PUT    /api/admin/reports/[id]/resolve  # حل بلاغ
GET    /api/admin/settings    # إعدادات المنصة
PUT    /api/admin/settings    # تحديث إعدادات
GET    /api/admin/analytics   # الإحصائيات
```

---

## 🚀 دليل النشر على الخدمات المجانية

### 1. إعداد قاعدة البيانات (Supabase)

```bash
# 1. أنشئ حساب على Supabase: https://supabase.com
# 2. أنشئ مشروع جديد
# 3. انسخ DATABASE_URL من Settings > Database

#DATABASE_URL example:
# postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

### 2. إعداد بيئة التطوير المحلي

```bash
# استنساخ المشروع
git clone https://github.com/YOUR_USERNAME/xylo.git
cd xylo

# تثبيت الحزم
bun install

# إنشاء ملف .env
cp .env.example .env

# تحرير ملف .env وأضف المتغيرات التالية:
# DATABASE_URL=postgresql://...
# JWT_SECRET=your-secret-key
# STRIPE_SECRET_KEY=sk_test_...
# STRIPE_WEBHOOK_SECRET=whsec_...

# توليد Prisma Client
bun run db:generate

# إنشاء الجداول
bun run db:push
```

### 3. النشر على Vercel

```bash
# 1. أنشئ حساب على Vercel: https://vercel.com
# 2. اربط حسابك بـ GitHub
# 3. استورد المشروع من GitHub
# 4. أضف متغيرات البيئة في Settings > Environment Variables
```

### 4. إعداد Stripe (Test Mode)

```bash
# 1. أنشئ حساب على Stripe: https://stripe.com
# 2. فعّل Test Mode
# 3. انسخ Secret Key من Developers > API Keys
# 4. أنشئ Webhook endpoint: https://your-domain.vercel.app/api/webhooks/stripe
# 5. انسخ Webhook Secret
```

---

## ⚙️ متغيرات البيئة

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"

# Stripe (Test Mode)
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="زايلو"

# Platform Settings
PLATFORM_COMMISSION_RATE="0.30"
MIN_PAYOUT_AMOUNT="10"
COIN_TO_USD_RATE="0.01"
DIAMOND_TO_USD_RATE="0.005"
```

---

## 🛠️ التقنيات المستخدمة

| التقنية | الاستخدام |
|---------|----------|
| Next.js 16 | إطار العمل الرئيسي |
| TypeScript | لغة البرمجة |
| Prisma | ORM لقاعدة البيانات |
| PostgreSQL | قاعدة البيانات |
| Tailwind CSS | التنسيقات |
| shadcn/ui | مكتبة المكونات |
| Zod | التحقق من البيانات |
| bcryptjs | تشفير كلمات المرور |
| jsonwebtoken | المصادقة |
| Stripe | بوابات الدفع |

---

## 📦 هيكل المشروع

```
xylo/
├── prisma/
│   └── schema.prisma      # هيكل قاعدة البيانات
├── src/
│   ├── app/
│   │   ├── api/           # API Routes
│   │   │   ├── auth/      # المصادقة
│   │   │   ├── articles/  # المقالات
│   │   │   ├── wallet/    # المحافظ
│   │   │   ├── gifts/     # الهدايا
│   │   │   ├── kyc/       # التحقق
│   │   │   ├── reports/   # البلاغات
│   │   │   └── admin/     # لوحة المسؤول
│   │   ├── page.tsx       # الصفحة الرئيسية
│   │   ├── layout.tsx     # التخطيط الرئيسي
│   │   └── globals.css    # الأنماط العامة
│   ├── components/
│   │   └── ui/            # مكونات shadcn/ui
│   └── lib/
│       ├── db.ts          # اتصال Prisma
│       ├── auth.ts        # أدوات المصادقة
│       ├── validators.ts  # مخططات Zod
│       ├── api-response.ts# أدوات الاستجابة
│       └── constants.ts   # الثوابت
├── public/
├── .env.example
└── package.json
```

---

## 🔐 النظام المالي

### شراء العملات
- القارئ يشتري "عملات افتراضية" (Coins) بأموال حقيقية عبر Stripe
- باقات متنوعة: 100 - 10,000 عملة
- مكافآت إضافية للباقات الكبيرة

### إرسال الهدايا
- 6 أنواع من الهدايا بتكاليف مختلفة
- تظهر تأثيرات بصرية لحظية
- تُحفظ في سجل المقال

### سحب الأرباح
- الكاتب يحصل على "ألماس" مقابل الهدايا
- الحد الأدنى للسحب: 1000 ألماس
- عمولة المنصة: 30%
- يتطلب تحقق KYC

---

## 📋 الخطوات القادمة

- [ ] إضافة نظام التعليقات
- [ ] إضافة الإشعارات الفورية
- [ ] تطبيق Socket.io للتأثيرات اللحظية
- [ ] إضافة نظام المتابعة
- [ ] لوحة تحكم الكاتب
- [ ] تطبيق موبايل

---

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT.

---

<div align="center">
  <p>صنع بـ ❤️ للمجتمع العربي</p>
</div>
