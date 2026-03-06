/**
 * API تسجيل الدخول - زايلو
 * POST /api/auth/login
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { verifyPassword, generateToken, setAuthCookie } from '@/lib/auth';
import { loginSchema } from '@/lib/validators';
import { successResponse, errorResponse, handleZodError } from '@/lib/api-response';
import { ERROR_MESSAGES } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    // قراءة البيانات من الطلب
    const body = await request.json();
    
    // التحقق من صحة البيانات
    const validationResult = loginSchema.safeParse(body);
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { email, password } = validationResult.data;
    
    // البحث عن المستخدم
    const user = await db.user.findUnique({
      where: { email },
      include: {
        wallet: true,
      },
    });
    
    if (!user) {
      return errorResponse(ERROR_MESSAGES.INVALID_CREDENTIALS, 401);
    }
    
    // التحقق من كلمة المرور
    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
      return errorResponse(ERROR_MESSAGES.INVALID_CREDENTIALS, 401);
    }
    
    // التحقق من حالة الحساب
    if (user.isSuspended) {
      return errorResponse(
        user.suspensionReason || ERROR_MESSAGES.USER_SUSPENDED,
        403
      );
    }
    
    // إنشاء توكن المصادقة
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });
    
    // تعيين ملف تعريف الارتباط
    await setAuthCookie(token);
    
    // إرجاع المستخدم بدون كلمة المرور
    const { password: _, ...userWithoutPassword } = user;
    
    return successResponse(
      {
        user: userWithoutPassword,
        token,
      },
      'تم تسجيل الدخول بنجاح'
    );
  } catch (error) {
    console.error('Login error:', error);
    return errorResponse('حدث خطأ أثناء تسجيل الدخول', 500);
  }
}
