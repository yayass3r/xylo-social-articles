/**
 * API شراء العملات - زايلو
 * POST /api/wallet/purchase-coins
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { purchaseCoinsSchema } from '@/lib/validators';
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  handleZodError,
} from '@/lib/api-response';
import { COIN_PACKAGES } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // قراءة وتحقق من البيانات
    const body = await request.json();
    const validationResult = purchaseCoinsSchema.safeParse(body);
    
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { packageId } = validationResult.data;
    
    // البحث عن الباقة
    const coinPackage = COIN_PACKAGES.find(p => p.coins === packageId);
    
    if (!coinPackage) {
      return errorResponse('باقة غير موجودة', 404);
    }
    
    // جلب المحفظة
    let wallet = await db.wallet.findUnique({
      where: { userId: user.id },
    });
    
    if (!wallet) {
      wallet = await db.wallet.create({
        data: {
          userId: user.id,
          coinBalance: 0,
          diamondBalance: 0,
          totalEarned: 0,
          totalWithdrawn: 0,
        },
      });
    }
    
    // إنشاء معاملة (محاكاة - في الإنتاج سيتم استخدام Stripe)
    const transaction = await db.transaction.create({
      data: {
        walletId: wallet.id,
        type: 'PURCHASE',
        status: 'COMPLETED', // محاكاة
        amount: coinPackage.coins + coinPackage.bonus,
        metadata: JSON.stringify({
          package: coinPackage,
          bonus: coinPackage.bonus,
        }),
      },
    });
    
    // تحديث رصيد المحفظة
    const totalCoins = coinPackage.coins + coinPackage.bonus;
    const updatedWallet = await db.wallet.update({
      where: { id: wallet.id },
      data: {
        coinBalance: { increment: totalCoins },
      },
    });
    
    return successResponse({
      wallet: updatedWallet,
      transaction,
      coinsAdded: totalCoins,
    }, 'تم شراء العملات بنجاح');
  } catch (error) {
    console.error('Purchase coins error:', error);
    return errorResponse('حدث خطأ أثناء شراء العملات', 500);
  }
}
