/**
 * أدوات الاستجابة API - زايلو
 * توحيد تنسيق الاستجابات
 */

import { NextResponse } from 'next/server';

// نوع الاستجابة الناجحة
interface SuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

// نوع الاستجابة الفاشلة
interface ErrorResponse {
  success: false;
  error: string;
  details?: unknown;
}

// نوع الاستجابة مع pagination
interface PaginatedResponse<T> {
  success: true;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

/**
 * استجابة ناجحة
 */
export function successResponse<T>(
  data: T,
  message?: string,
  status: number = 200
): NextResponse<SuccessResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      ...(message && { message }),
    },
    { status }
  );
}

/**
 * استجابة فاشلة
 */
export function errorResponse(
  error: string,
  status: number = 400,
  details?: unknown
): NextResponse<ErrorResponse> {
  return NextResponse.json(
    {
      success: false,
      error,
      ...(details && { details }),
    },
    { status }
  );
}

/**
 * استجابة غير مصرح
 */
export function unauthorizedResponse(
  message: string = 'يجب تسجيل الدخول أولاً'
): NextResponse<ErrorResponse> {
  return errorResponse(message, 401);
}

/**
 * استجابة ممنوع
 */
export function forbiddenResponse(
  message: string = 'ليس لديك صلاحية للقيام بهذا الإجراء'
): NextResponse<ErrorResponse> {
  return errorResponse(message, 403);
}

/**
 * استجابة غير موجود
 */
export function notFoundResponse(
  message: string = 'المورد غير موجود'
): NextResponse<ErrorResponse> {
  return errorResponse(message, 404);
}

/**
 * استجابة خطأ في التحقق
 */
export function validationErrorResponse(
  errors: unknown
): NextResponse<ErrorResponse> {
  return errorResponse('بيانات غير صحيحة', 422, errors);
}

/**
 * استجابة خطأ في الخادم
 */
export function serverErrorResponse(
  message: string = 'حدث خطأ في الخادم'
): NextResponse<ErrorResponse> {
  return errorResponse(message, 500);
}

/**
 * استجابة مع pagination
 */
export function paginatedResponse<T>(
  data: T[],
  page: number,
  limit: number,
  total: number
): NextResponse<PaginatedResponse<T>> {
  const totalPages = Math.ceil(total / limit);
  return NextResponse.json({
    success: true,
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasMore: page < totalPages,
    },
  });
}

/**
 * معالجة أخطاء Zod
 */
export function handleZodError(error: unknown): NextResponse<ErrorResponse> {
  if (error && typeof error === 'object' && 'issues' in error) {
    const zodError = error as { issues: Array<{ message: string; path: string[] }> };
    const messages = zodError.issues.map(
      issue => `${issue.path.join('.')}: ${issue.message}`
    );
    return validationErrorResponse(messages);
  }
  return validationErrorResponse('بيانات غير صحيحة');
}
