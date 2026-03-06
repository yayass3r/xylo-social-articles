/**
 * API إرسال هدية - زايلو
 * POST /api/wallet/tip
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { sendGiftSchema } from '@/lib/validators';
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  notFoundResponse,
  handleZodError,
} from '@/lib/api-response';
import { ERROR_MESSAGES } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // قراءة وتحقق من البيانات
    const body = await request.json();
    const validationResult = sendGiftSchema.safeParse(body);
    
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { articleId, giftId, message } = validationResult.data;
    
    // جلب المحفظة
    const senderWallet = await db.wallet.findUnique({
      where: { userId: user.id },
    });
    
    if (!senderWallet) {
      return errorResponse('المحفظة غير موجودة', 404);
    }
    
    // جلب المقال
    const article = await db.article.findUnique({
      where: { id: articleId },
      include: {
        author: {
          include: { wallet: true },
        },
      },
    });
    
    if (!article) {
      return notFoundResponse(ERROR_MESSAGES.ARTICLE_NOT_FOUND);
    }
    
    // جلب الهدية
    const gift = await db.gift.findUnique({
      where: { id: giftId },
    });
    
    if (!gift || !gift.isActive) {
      return notFoundResponse('الهدية غير موجودة');
    }
    
    // التحقق من الرصيد
    if (senderWallet.coinBalance < gift.coinCost) {
      return errorResponse(ERROR_MESSAGES.INSUFFICIENT_BALANCE, 400);
    }
    
    // إنشاء هدية المقال
    const articleGift = await db.articleGift.create({
      data: {
        articleId,
        senderId: user.id,
        giftId,
        message,
      },
    });
    
    // خصم العملات من المرسل
    await db.wallet.update({
      where: { id: senderWallet.id },
      data: {
        coinBalance: { decrement: gift.coinCost },
      },
    });
    
    // إنشاء معاملة للمرسل
    await db.transaction.create({
      data: {
        walletId: senderWallet.id,
        type: 'TIP',
        status: 'COMPLETED',
        amount: gift.coinCost,
        metadata: JSON.stringify({
          articleId,
          giftId,
          articleGiftId: articleGift.id,
        }),
      },
    });
    
    // إضافة الألماس للكاتب
    if (article.author.wallet) {
      await db.wallet.update({
        where: { id: article.author.wallet.id },
        data: {
          diamondBalance: { increment: gift.diamondValue },
          totalEarned: { increment: gift.diamondValue },
        },
      });
    }
    
    return successResponse({
      gift: articleGift,
      coinCost: gift.coinCost,
      diamondValue: gift.diamondValue,
    }, 'تم إرسال الهدية بنجاح');
  } catch (error) {
    console.error('Send gift error:', error);
    return errorResponse('حدث خطأ أثناء إرسال الهدية', 500);
  }
}
