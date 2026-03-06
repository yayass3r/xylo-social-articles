/**
 * مخططات التحقق من البيانات - زايلو
 * باستخدام zod للتحقق من صحة البيانات المدخلة
 */

import { z } from 'zod';

// ============================================
// التحقق من المستخدمين
// ============================================

// تسجيل مستخدم جديد
export const registerSchema = z.object({
  name: z.string().min(2, 'الاسم يجب أن يكون حرفين على الأقل').max(50, 'الاسم طويل جداً'),
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  password: z.string()
    .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
    .regex(/[A-Z]/, 'كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل')
    .regex(/[a-z]/, 'كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل')
    .regex(/[0-9]/, 'كلمة المرور يجب أن تحتوي على رقم واحد على الأقل'),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'يجب قبول الشروط والأحكام',
  }),
});

export type RegisterInput = z.infer<typeof registerSchema>;

// تسجيل الدخول
export const loginSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  password: z.string().min(1, 'كلمة المرور مطلوبة'),
});

export type LoginInput = z.infer<typeof loginSchema>;

// تحديث الملف الشخصي
export const updateProfileSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  bio: z.string().max(500, 'السيرة الذاتية طويلة جداً').optional(),
  avatar: z.string().url('رابط الصورة غير صحيح').optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

// ============================================
// التحقق من المقالات
// ============================================

// إنشاء مقال جديد
export const createArticleSchema = z.object({
  title: z.string().min(5, 'العنوان قصير جداً').max(200, 'العنوان طويل جداً'),
  content: z.string().min(50, 'المحتوى يجب أن يكون 50 حرف على الأقل'),
  excerpt: z.string().max(300, 'الملخص طويل جداً').optional(),
  coverImage: z.string().url('رابط الصورة غير صحيح').optional(),
  categoryId: z.string().optional(),
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;

// تحديث مقال
export const updateArticleSchema = createArticleSchema.partial();

export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;

// فلترة المقالات
export const articlesFilterSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
  category: z.string().optional(),
  author: z.string().optional(),
  status: z.enum(['DRAFT', 'PENDING', 'PUBLISHED', 'REJECTED']).optional(),
  search: z.string().optional(),
  sort: z.enum(['newest', 'oldest', 'popular']).default('newest'),
});

export type ArticlesFilterInput = z.infer<typeof articlesFilterSchema>;

// ============================================
// التحقق من المحفظة والمعاملات
// ============================================

// شراء عملات
export const purchaseCoinsSchema = z.object({
  packageId: z.number().int().positive(),
  stripePaymentId: z.string().optional(),
});

export type PurchaseCoinsInput = z.infer<typeof purchaseCoinsSchema>;

// إرسال هدية
export const sendGiftSchema = z.object({
  articleId: z.string(),
  giftId: z.string(),
  message: z.string().max(200, 'الرسالة طويلة جداً').optional(),
});

export type SendGiftInput = z.infer<typeof sendGiftSchema>;

// طلب سحب
export const payoutRequestSchema = z.object({
  amount: z.number().int().positive().min(1000, 'الحد الأدنى للسحب 1000 ألماس'),
  bankName: z.string().min(2, 'اسم البنك مطلوب'),
  bankAccount: z.string().min(5, 'رقم الحساب غير صحيح'),
  accountHolder: z.string().min(2, 'اسم صاحب الحساب مطلوب'),
});

export type PayoutRequestInput = z.infer<typeof payoutRequestSchema>;

// ============================================
// التحقق من KYC
// ============================================

// إرسال طلب التحقق
export const kycSubmitSchema = z.object({
  fullName: z.string().min(3, 'الاسم الكامل مطلوب').max(100),
  idNumber: z.string().min(5, 'رقم الهوية غير صحيح').max(50),
  idFrontImage: z.string().url('صورة الهوية الأمامية مطلوبة'),
  idBackImage: z.string().url('صورة الهوية الخلفية مطلوبة'),
  selfieImage: z.string().url('صورة السيلفي مطلوبة'),
});

export type KycSubmitInput = z.infer<typeof kycSubmitSchema>;

// ============================================
// التحقق من البلاغات
// ============================================

// إرسال بلاغ
export const reportSchema = z.object({
  reportedUserId: z.string().optional(),
  reportedArticleId: z.string().optional(),
  reason: z.enum(['SPAM', 'HARASSMENT', 'INAPPROPRIATE', 'COPYRIGHT', 'MISINFORMATION', 'OTHER']),
  description: z.string().max(1000, 'الوصف طويل جداً').optional(),
}).refine(
  data => data.reportedUserId || data.reportedArticleId,
  { message: 'يجب تحديد المستخدم أو المقال المُبلّغ عنه' }
);

export type ReportInput = z.infer<typeof reportSchema>;

// ============================================
// التحقق من إدارة المسؤول
// ============================================

// إيقاف مستخدم
export const suspendUserSchema = z.object({
  reason: z.string().min(5, 'سبب الإيقاف مطلوب').max(500),
});

export type SuspendUserInput = z.infer<typeof suspendUserSchema>;

// موافقة على مقال
export const approveArticleSchema = z.object({
  approve: z.boolean(),
  rejectionReason: z.string().optional(),
}).refine(
  data => data.approve || data.rejectionReason,
  { message: 'يجب تحديد سبب الرفض' }
);

// معالجة طلب سحب
export const processPayoutSchema = z.object({
  approve: z.boolean(),
  rejectionReason: z.string().optional(),
});

// موافقة على KYC
export const processKycSchema = z.object({
  approve: z.boolean(),
  rejectionReason: z.string().optional(),
});

// حل بلاغ
export const resolveReportSchema = z.object({
  status: z.enum(['RESOLVED', 'DISMISSED']),
  resolution: z.string().max(500).optional(),
});

// ============================================
// التحقق من التصنيفات
// ============================================

export const createCategorySchema = z.object({
  name: z.string().min(2).max(50),
  slug: z.string().min(2).max(50).regex(/^[a-z0-9-]+$/, 'الرابط يجب أن يحتوي على أحرف صغيرة وأرقام وشرطات فقط'),
  description: z.string().max(200).optional(),
  icon: z.string().optional(),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;

// ============================================
// التحقق من الهدايا
// ============================================

export const createGiftSchema = z.object({
  name: z.string().min(1).max(50),
  icon: z.string().min(1),
  coinCost: z.number().int().positive(),
  diamondValue: z.number().int().positive(),
  animation: z.string().optional(),
  sortOrder: z.number().int().default(0),
});

export type CreateGiftInput = z.infer<typeof createGiftSchema>;

// ============================================
// التحقق من الإعدادات
// ============================================

export const updateSettingSchema = z.object({
  key: z.string().min(1),
  value: z.any(),
  description: z.string().optional(),
});

export type UpdateSettingInput = z.infer<typeof updateSettingSchema>;
