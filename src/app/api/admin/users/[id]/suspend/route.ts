/**
 * API إيقاف مستخدم - زايلو
 * PUT /api/admin/users/[id]/suspend
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { suspendUserSchema } from '@/lib/validators';
import { successResponse, unauthorizedResponse, forbiddenResponse, notFoundResponse, handleZodError, errorResponse } from '@/lib/api-response';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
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
    
    const { id } = await params;
    
    // التحقق من وجود المستخدم
    const targetUser = await db.user.findUnique({
      where: { id },
    });
    
    if (!targetUser) {
      return notFoundResponse('المستخدم غير موجود');
    }
    
    // لا يمكن إيقاف مسؤول
    if (targetUser.role === 'ADMIN') {
      return errorResponse('لا يمكن إيقاف حساب مسؤول', 400);
    }
    
    // قراءة وتحقق من البيانات
    const body = await request.json();
    const validationResult = suspendUserSchema.safeParse(body);
    
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { reason } = validationResult.data;
    
    // تحديث حالة المستخدم
    const updatedUser = await db.user.update({
      where: { id },
      data: {
        isSuspended: true,
        suspensionReason: reason,
      },
    });
    
    return successResponse(updatedUser, 'تم إيقاف المستخدم بنجاح');
  } catch (error) {
    console.error('Suspend user error:', error);
    return errorResponse('حدث خطأ أثناء إيقاف المستخدم', 500);
  }
}
