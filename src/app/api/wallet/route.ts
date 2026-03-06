/**
 * API المحفظة - زايلو
 * GET /api/wallet - رصيد المحفظة
 */

import { successResponse, unauthorizedResponse } from '@/lib/api-response';
import { getCurrentUser } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET() {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // جلب المحفظة مع آخر المعاملات
    const wallet = await db.wallet.findUnique({
      where: { userId: user.id },
      include: {
        transactions: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });
    
    if (!wallet) {
      // إنشاء محفظة إذا لم تكن موجودة
      const newWallet = await db.wallet.create({
        data: {
          userId: user.id,
          coinBalance: 0,
          diamondBalance: 0,
          totalEarned: 0,
          totalWithdrawn: 0,
        },
        include: {
          transactions: true,
        },
      });
      
      return successResponse(newWallet);
    }
    
    return successResponse(wallet);
  } catch (error) {
    console.error('Get wallet error:', error);
    return successResponse(null);
  }
}
