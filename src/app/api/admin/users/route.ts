/**
 * API إدارة المستخدمين - زايلو
 * GET /api/admin/users - قائمة المستخدمين
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { successResponse, unauthorizedResponse, forbiddenResponse, paginatedResponse, errorResponse } from '@/lib/api-response';

export async function GET(request: NextRequest) {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // التحقق من صلاحيات المسؤول
    if (user.role !== 'ADMIN') {
      return forbiddenResponse();
    }
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search') || '';
    const role = searchParams.get('role') || '';
    
    // بناء شروط البحث
    const where: Record<string, unknown> = {};
    
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
      ];
    }
    
    if (role) {
      where.role = role;
    }
    
    // حساب العدد الإجمالي
    const total = await db.user.count({ where });
    
    // جلب المستخدمين
    const users = await db.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        bio: true,
        role: true,
        isVerified: true,
        isKycVerified: true,
        isSuspended: true,
        suspensionReason: true,
        createdAt: true,
        wallet: {
          select: {
            coinBalance: true,
            diamondBalance: true,
          },
        },
      },
    });
    
    return paginatedResponse(users, page, limit, total);
  } catch (error) {
    console.error('Get users error:', error);
    return errorResponse('حدث خطأ أثناء جلب المستخدمين', 500);
  }
}
