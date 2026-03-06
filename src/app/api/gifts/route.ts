/**
 * API الهدايا - زايلو
 * GET /api/gifts - قائمة الهدايا المتاحة
 */

import { db } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { DEFAULT_GIFTS } from '@/lib/constants';

export async function GET() {
  try {
    // جلب الهدايا من قاعدة البيانات
    let gifts = await db.gift.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });
    
    // إذا لم تكن هناك هدايا، أنشئ الهدايا الافتراضية
    if (gifts.length === 0) {
      gifts = await db.gift.createMany({
        data: DEFAULT_GIFTS.map(g => ({
          ...g,
          isActive: true,
        })),
      });
      
      gifts = await db.gift.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: 'asc' },
      });
    }
    
    return successResponse(gifts);
  } catch (error) {
    console.error('Get gifts error:', error);
    return errorResponse('حدث خطأ أثناء جلب الهدايا', 500);
  }
}
