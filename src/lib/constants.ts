/**
 * ثوابت المنصة - زايلو
 * القيم الثابتة المستخدمة في جميع أنحاء التطبيق
 */

// ============================================
// ثوابت المستخدمين
// ============================================
export const USER_ROLES = {
  USER: 'USER',
  WRITER: 'WRITER',
  ADMIN: 'ADMIN',
} as const;

export const ROLE_LABELS: Record<string, string> = {
  USER: 'مستخدم',
  WRITER: 'كاتب',
  ADMIN: 'مسؤول',
};

// ============================================
// ثوابت المقالات
// ============================================
export const ARTICLE_STATUS = {
  DRAFT: 'DRAFT',
  PENDING: 'PENDING',
  PUBLISHED: 'PUBLISHED',
  REJECTED: 'REJECTED',
} as const;

export const ARTICLE_STATUS_LABELS: Record<string, string> = {
  DRAFT: 'مسودة',
  PENDING: 'قيد المراجعة',
  PUBLISHED: 'منشور',
  REJECTED: 'مرفوض',
};

export const ARTICLE_STATUS_COLORS: Record<string, string> = {
  DRAFT: 'bg-gray-500',
  PENDING: 'bg-yellow-500',
  PUBLISHED: 'bg-green-500',
  REJECTED: 'bg-red-500',
};

// ============================================
// ثوابت المعاملات
// ============================================
export const TRANSACTION_TYPES = {
  PURCHASE: 'PURCHASE',
  TIP: 'TIP',
  WITHDRAWAL: 'WITHDRAWAL',
  REFUND: 'REFUND',
} as const;

export const TRANSACTION_TYPE_LABELS: Record<string, string> = {
  PURCHASE: 'شراء عملات',
  TIP: 'إرسال هدية',
  WITHDRAWAL: 'سحب',
  REFUND: 'استرداد',
};

export const TRANSACTION_STATUS = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
} as const;

export const TRANSACTION_STATUS_LABELS: Record<string, string> = {
  PENDING: 'قيد الانتظار',
  COMPLETED: 'مكتملة',
  FAILED: 'فاشلة',
  CANCELLED: 'ملغاة',
};

// ============================================
// ثوابت KYC
// ============================================
export const KYC_STATUS = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export const KYC_STATUS_LABELS: Record<string, string> = {
  PENDING: 'قيد المراجعة',
  APPROVED: 'موافق عليه',
  REJECTED: 'مرفوض',
};

// ============================================
// ثوابت طلبات السحب
// ============================================
export const PAYOUT_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  REJECTED: 'REJECTED',
} as const;

export const PAYOUT_STATUS_LABELS: Record<string, string> = {
  PENDING: 'قيد الانتظار',
  PROCESSING: 'قيد المعالجة',
  COMPLETED: 'مكتمل',
  REJECTED: 'مرفوض',
};

// ============================================
// ثوابت البلاغات
// ============================================
export const REPORT_REASONS = {
  SPAM: 'SPAM',
  HARASSMENT: 'HARASSMENT',
  INAPPROPRIATE: 'INAPPROPRIATE',
  COPYRIGHT: 'COPYRIGHT',
  MISINFORMATION: 'MISINFORMATION',
  OTHER: 'OTHER',
} as const;

export const REPORT_REASON_LABELS: Record<string, string> = {
  SPAM: 'محتوى غير مرغوب',
  HARASSMENT: 'تحرش أو تنمر',
  INAPPROPRIATE: 'محتوى غير لائق',
  COPYRIGHT: 'انتهاك حقوق النشر',
  MISINFORMATION: 'معلومات مضللة',
  OTHER: 'سبب آخر',
};

export const REPORT_STATUS = {
  PENDING: 'PENDING',
  REVIEWED: 'REVIEWED',
  RESOLVED: 'RESOLVED',
  DISMISSED: 'DISMISSED',
} as const;

export const REPORT_STATUS_LABELS: Record<string, string> = {
  PENDING: 'قيد المراجعة',
  REVIEWED: 'تمت المراجعة',
  RESOLVED: 'تم الحل',
  DISMISSED: 'تم الرفض',
};

// ============================================
// ثوابت الهدايا الافتراضية
// ============================================
export const DEFAULT_GIFTS = [
  { name: 'وردة حمراء', icon: '🌹', coinCost: 10, diamondValue: 8, sortOrder: 1 },
  { name: 'قلب', icon: '❤️', coinCost: 20, diamondValue: 16, sortOrder: 2 },
  { name: 'نجمة', icon: '⭐', coinCost: 50, diamondValue: 40, sortOrder: 3 },
  { name: 'ماسة', icon: '💎', coinCost: 100, diamondValue: 80, sortOrder: 4 },
  { name: 'كأس', icon: '🏆', coinCost: 200, diamondValue: 160, sortOrder: 5 },
  { name: 'تاج', icon: '👑', coinCost: 500, diamondValue: 400, sortOrder: 6 },
];

// ============================================
// ثوابت التصنيفات الافتراضية
// ============================================
export const DEFAULT_CATEGORIES = [
  { name: 'تقنية', slug: 'technology', icon: '💻', description: 'مقالات التقنية والبرمجة' },
  { name: 'ثقافة', slug: 'culture', icon: '📚', description: 'مقالات ثقافية وأدبية' },
  { name: 'علوم', slug: 'science', icon: '🔬', description: 'مقالات علمية' },
  { name: 'أسلوب حياة', slug: 'lifestyle', icon: '🌟', description: 'مقالات نمط الحياة' },
  { name: 'سفر', slug: 'travel', icon: '✈️', description: 'مقالات السفر والسياحة' },
  { name: 'طعام', slug: 'food', icon: '🍽️', description: 'مقالات الطعام والطبخ' },
];

// ============================================
// ثوابت المحفظة
// ============================================
export const COIN_PACKAGES = [
  { coins: 100, price: 0.99, bonus: 0 },
  { coins: 500, price: 4.49, bonus: 50 },
  { coins: 1000, price: 8.99, bonus: 150 },
  { coins: 2500, price: 19.99, bonus: 500 },
  { coins: 5000, price: 34.99, bonus: 1500 },
  { coins: 10000, price: 59.99, bonus: 4000 },
];

// الحد الأدنى للسحب (بالألماس)
export const MIN_PAYOUT_AMOUNT = 1000;

// ============================================
// ثوابت الصفحات
// ============================================
export const ITEMS_PER_PAGE = 12;
export const ARTICLES_PER_PAGE = 10;
export const ADMIN_ITEMS_PER_PAGE = 20;

// ============================================
// روابط المنصة
// ============================================
export const PLATFORM_LINKS = {
  terms: '/terms',
  privacy: '/privacy',
  contact: '/contact',
  about: '/about',
};

// ============================================
// رسائل الخطأ
// ============================================
export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'يجب تسجيل الدخول أولاً',
  FORBIDDEN: 'ليس لديك صلاحية للقيام بهذا الإجراء',
  NOT_FOUND: 'المورد غير موجود',
  INVALID_CREDENTIALS: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  EMAIL_EXISTS: 'البريد الإلكتروني مستخدم بالفعل',
  USER_SUSPENDED: 'تم تعليق حسابك',
  INSUFFICIENT_BALANCE: 'رصيد غير كافٍ',
  KYC_REQUIRED: 'يجب التحقق من هويتك أولاً',
  ARTICLE_NOT_FOUND: 'المقال غير موجود',
};
