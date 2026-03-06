import { z } from 'zod'

// ============================================
// مخططات المستخدمين
// ============================================

export const registerSchema = z.object({
  name: z.string().min(2, 'الاسم يجب أن يكون حرفين على الأقل'),
  email: z.string().email('البريد الإلكتروني غير صالح'),
  password: z.string()
    .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
    .regex(/[A-Z]/, 'كلمة المرور يجب أن تحتوي على حرف كبير')
    .regex(/[0-9]/, 'كلمة المرور يجب أن تحتوي على رقم'),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'يجب الموافقة على الشروط والأحكام'
  })
}).refine(data => data.password === data.confirmPassword, {
  message: 'كلمتا المرور غير متطابقتين',
  path: ['confirmPassword']
})

export const loginSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صالح'),
  password: z.string().min(1, 'كلمة المرور مطلوبة')
})

export const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  bio: z.string().max(500).optional(),
  avatar: z.string().url().optional()
})

// ============================================
// مخططات المقالات
// ============================================

export const createArticleSchema = z.object({
  title: z.string().min(10, 'العنوان يجب أن يكون 10 أحرف على الأقل').max(200),
  content: z.string().min(100, 'المحتوى يجب أن يكون 100 حرف على الأقل'),
  excerpt: z.string().max(300).optional(),
  coverImage: z.string().url().optional(),
  categoryId: z.string().optional()
})

export const updateArticleSchema = createArticleSchema.partial()

// ============================================
// مخططات المحفظة
// ============================================

export const purchaseCoinsSchema = z.object({
  amount: z.number().min(100, 'الحد الأدنى للشراء 100 عملة').max(100000, 'الحد الأقصى 100,000 عملة'),
  paymentMethodId: z.string().optional()
})

export const tipSchema = z.object({
  articleId: z.string(),
  giftId: z.string(),
  message: z.string().max(200).optional()
})

export const payoutRequestSchema = z.object({
  amount: z.number().min(10, 'الحد الأدنى للسحب 10 ألماس'),
  bankName: z.string().min(2),
  bankAccount: z.string().min(5),
  accountHolder: z.string().min(2),
  iban: z.string().optional()
})

// ============================================
// مخططات KYC
// ============================================

export const kycSubmitSchema = z.object({
  fullName: z.string().min(3, 'الاسم الكامل مطلوب'),
  idNumber: z.string().min(5, 'رقم الهوية مطلوب'),
  dateOfBirth: z.string().optional(),
  idFrontImage: z.string().min(1, 'صورة وجه البطاقة مطلوبة'),
  idBackImage: z.string().optional(),
  selfieImage: z.string().min(1, 'الصورة الشخصية مطلوبة')
})

// ============================================
// مخططات البلاغات
// ============================================

export const reportSchema = z.object({
  reportedUserId: z.string().optional(),
  reportedArticleId: z.string().optional(),
  reason: z.enum(['SPAM', 'HARASSMENT', 'HATE_SPEECH', 'MISINFORMATION', 'COPYRIGHT', 'INAPPROPRIATE', 'OTHER']),
  description: z.string().max(1000).optional()
})

// ============================================
// مخططات المسؤول
// ============================================

export const suspendUserSchema = z.object({
  reason: z.string().min(5, 'سبب الإيقاف مطلوب'),
  duration: z.number().optional() // بالأيام
})

export const reviewArticleSchema = z.object({
  action: z.enum(['approve', 'reject']),
  rejectionReason: z.string().optional()
}).refine(data => data.action !== 'reject' || data.rejectionReason, {
  message: 'سبب الرفض مطلوب'
})

export const reviewKycSchema = z.object({
  action: z.enum(['approve', 'reject']),
  rejectionReason: z.string().optional()
})

export const processPayoutSchema = z.object({
  action: z.enum(['approve', 'reject']),
  rejectionReason: z.string().optional()
})

export const updateSettingsSchema = z.object({
  commissionRate: z.number().min(0).max(1).optional(),
  minPayoutAmount: z.number().min(1).optional(),
  coinToUsdRate: z.number().positive().optional(),
  diamondToUsdRate: z.number().positive().optional()
})

// ============================================
// أنواع TypeScript
// ============================================

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type CreateArticleInput = z.infer<typeof createArticleSchema>
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>
export type PurchaseCoinsInput = z.infer<typeof purchaseCoinsSchema>
export type TipInput = z.infer<typeof tipSchema>
export type PayoutRequestInput = z.infer<typeof payoutRequestSchema>
export type KycSubmitInput = z.infer<typeof kycSubmitSchema>
export type ReportInput = z.infer<typeof reportSchema>
