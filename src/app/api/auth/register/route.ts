/**
 * API تسجيل مستخدم جديد - زايلو
 * POST /api/auth/register
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { hashPassword, generateToken, setAuthCookie } from '@/lib/auth';
import { registerSchema } from '@/lib/validators';
import { successResponse, errorResponse, handleZodError } from '@/lib/api-response';
import { ERROR_MESSAGES } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    // قراءة البيانات من الطلب
    const body = await request.json();
    
    // التحقق من صحة البيانات
    const validationResult = registerSchema.safeParse(body);
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { name, email, password } = validationResult.data;
    
    // التحقق من عدم وجود المستخدم
    const existingUser = await db.user.findUnique({
      where: { email },
    });
    
    if (existingUser) {
      return errorResponse(ERROR_MESSAGES.EMAIL_EXISTS, 409);
    }
    
    // تشفير كلمة المرور
    const hashedPassword = await hashPassword(password);
    
    // إنشاء المستخدم
    const user = await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'USER',
        termsAcceptedAt: new Date(),
        privacyAcceptedAt: new Date(),
      },
    });
    
    // إنشاء محفظة للمستخدم
    await db.wallet.create({
      data: {
        userId: user.id,
        coinBalance: 0,
        diamondBalance: 0,
        totalEarned: 0,
        totalWithdrawn: 0,
      },
    });
    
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
      'تم إنشاء الحساب بنجاح',
      201
    );
  } catch (error) {
    console.error('Register error:', error);
    return errorResponse('حدث خطأ أثناء إنشاء الحساب', 500);
  }
}
