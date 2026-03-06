/**
 * API إدارة المقالات - زايلو
 * GET /api/admin/articles - قائمة المقالات للإدارة
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { successResponse, unauthorizedResponse, forbiddenResponse, paginatedResponse, errorResponse } from '@/lib/api-response';

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user || user.role !== 'ADMIN') {
      return forbiddenResponse();
    }
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const status = searchParams.get('status') || '';
    
    const where: Record<string, unknown> = {};
    if (status) {
      where.status = status;
    }
    
    const total = await db.article.count({ where });
    
    const articles = await db.article.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        author: {
          select: { id: true, name: true, email: true },
        },
        category: true,
      },
    });
    
    return paginatedResponse(articles, page, limit, total);
  } catch (error) {
    console.error('Get admin articles error:', error);
    return errorResponse('حدث خطأ', 500);
  }
}
