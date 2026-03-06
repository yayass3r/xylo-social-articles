/**
 * API طلب سحب - زايلو
 * POST /api/wallet/request-payout
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { payoutRequestSchema } from '@/lib/validators';
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  handleZodError,
} from '@/lib/api-response';
import { ERROR_MESSAGES, MIN_PAYOUT_AMOUNT } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // التحقق من KYC
    const kyc = await db.kycVerification.findUnique({
      where: { userId: user.id },
    });
    
    if (!kyc || kyc.status !== 'APPROVED') {
      return errorResponse(ERROR_MESSAGES.KYC_REQUIRED, 400);
    }
    
    // قراءة وتحقق من البيانات
    const body = await request.json();
    const validationResult = payoutRequestSchema.safeParse(body);
    
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { amount, bankName, bankAccount, accountHolder } = validationResult.data;
    
    // جلب المحفظة
    const wallet = await db.wallet.findUnique({
      where: { userId: user.id },
    });
    
    if (!wallet) {
      return errorResponse('المحفظة غير موجودة', 404);
    }
    
    // التحقق من الحد الأدنى
    if (amount < MIN_PAYOUT_AMOUNT) {
      return errorResponse(`الحد الأدنى للسحب ${MIN_PAYOUT_AMOUNT} ألماس`, 400);
    }
    
    // التحقق من الرصيد
    if (wallet.diamondBalance < amount) {
      return errorResponse(ERROR_MESSAGES.INSUFFICIENT_BALANCE, 400);
    }
    
    // إنشاء طلب السحب
    const payoutRequest = await db.payoutRequest.create({
      data: {
        userId: user.id,
        amount,
        bankName,
        bankAccount,
        accountHolder,
        status: 'PENDING',
      },
    });
    
    // خصم من الرصيد (معلق حتى الموافقة)
    await db.wallet.update({
      where: { id: wallet.id },
      data: {
        diamondBalance: { decrement: amount },
      },
    });
    
    // إنشاء معاملة
    await db.transaction.create({
      data: {
        walletId: wallet.id,
        type: 'WITHDRAWAL',
        status: 'PENDING',
        amount,
        metadata: JSON.stringify({
          payoutRequestId: payoutRequest.id,
        }),
      },
    });
    
    return successResponse(payoutRequest, 'تم تقديم طلب السحب بنجاح');
  } catch (error) {
    console.error('Payout request error:', error);
    return errorResponse('حدث خطأ أثناء تقديم طلب السحب', 500);
  }
}
