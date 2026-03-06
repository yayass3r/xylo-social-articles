/**
 * API تسجيل الخروج - زايلو
 * POST /api/auth/logout
 */

import { successResponse } from '@/lib/api-response';
import { clearAuthCookie } from '@/lib/auth';

export async function POST() {
  try {
    // حذف ملف تعريف الارتباط
    await clearAuthCookie();
    
    return successResponse(null, 'تم تسجيل الخروج بنجاح');
  } catch (error) {
    console.error('Logout error:', error);
    return successResponse(null, 'تم تسجيل الخروج');
  }
}
