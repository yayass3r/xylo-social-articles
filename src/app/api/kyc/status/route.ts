/**
 * API حالة التحقق KYC - زايلو
 * GET /api/kyc/status
 */

import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { successResponse, unauthorizedResponse } from '@/lib/api-response';

export async function GET() {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // جلب حالة التحقق
    const kycVerification = await db.kycVerification.findUnique({
      where: { userId: user.id },
    });
    
    if (!kycVerification) {
      return successResponse({
        status: null,
        message: 'لم يتم تقديم طلب التحقق بعد',
      });
    }
    
    return successResponse(kycVerification);
  } catch (error) {
    console.error('KYC status error:', error);
    return successResponse({
      status: null,
      message: 'حدث خطأ أثناء جلب حالة التحقق',
    });
  }
}
