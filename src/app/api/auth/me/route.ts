/**
 * API الحصول على المستخدم الحالي - زايلو
 * GET /api/auth/me
 */

import { successResponse, unauthorizedResponse } from '@/lib/api-response';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    // الحصول على المستخدم الحالي
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // التحقق من حالة الحساب
    if (user.isSuspended) {
      return unauthorizedResponse(user.suspensionReason || 'تم تعليق حسابك');
    }
    
    // إرجاع المستخدم بدون كلمة المرور
    const { password: _, ...userWithoutPassword } = user;
    
    return successResponse(userWithoutPassword);
  } catch (error) {
    console.error('Get current user error:', error);
    return unauthorizedResponse();
  }
}
