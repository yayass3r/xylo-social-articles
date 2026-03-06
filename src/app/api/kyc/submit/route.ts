/**
 * API إرسال طلب التحقق KYC - زايلو
 * POST /api/kyc/submit
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { kycSubmitSchema } from '@/lib/validators';
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  handleZodError,
} from '@/lib/api-response';

export async function POST(request: NextRequest) {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // التحقق من عدم وجود طلب سابق
    const existingKyc = await db.kycVerification.findUnique({
      where: { userId: user.id },
    });
    
    if (existingKyc) {
      if (existingKyc.status === 'PENDING') {
        return errorResponse('لديك طلب تحقق قيد المراجعة', 400);
      }
      if (existingKyc.status === 'APPROVED') {
        return errorResponse('تم التحقق من هويتك بالفعل', 400);
      }
    }
    
    // قراءة وتحقق من البيانات
    const body = await request.json();
    const validationResult = kycSubmitSchema.safeParse(body);
    
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { fullName, idNumber, idFrontImage, idBackImage, selfieImage } = validationResult.data;
    
    // إنشاء أو تحديث طلب التحقق
    const kycVerification = await db.kycVerification.upsert({
      where: { userId: user.id },
      update: {
        fullName,
        idNumber,
        idFrontImage,
        idBackImage,
        selfieImage,
        status: 'PENDING',
        rejectionReason: null,
        reviewedBy: null,
        reviewedAt: null,
      },
      create: {
        userId: user.id,
        fullName,
        idNumber,
        idFrontImage,
        idBackImage,
        selfieImage,
        status: 'PENDING',
      },
    });
    
    return successResponse(kycVerification, 'تم تقديم طلب التحقق بنجاح', 201);
  } catch (error) {
    console.error('KYC submit error:', error);
    return errorResponse('حدث خطأ أثناء تقديم طلب التحقق', 500);
  }
}
