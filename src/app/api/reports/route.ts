/**
 * API البلاغات - زايلو
 * GET /api/reports - قائمة بلاغات المستخدم
 * POST /api/reports - إرسال بلاغ جديد
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { reportSchema } from '@/lib/validators';
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  paginatedResponse,
  handleZodError,
} from '@/lib/api-response';

/**
 * GET - قائمة بلاغات المستخدم
 */
export async function GET(request: NextRequest) {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    
    // حساب العدد الإجمالي
    const total = await db.report.count({
      where: { reporterId: user.id },
    });
    
    // جلب البلاغات
    const reports = await db.report.findMany({
      where: { reporterId: user.id },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        reportedUser: {
          select: { id: true, name: true, avatar: true },
        },
        reportedArticle: {
          select: { id: true, title: true, slug: true },
        },
      },
    });
    
    return paginatedResponse(reports, page, limit, total);
  } catch (error) {
    console.error('Get reports error:', error);
    return errorResponse('حدث خطأ أثناء جلب البلاغات', 500);
  }
}

/**
 * POST - إرسال بلاغ جديد
 */
export async function POST(request: NextRequest) {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // قراءة وتحقق من البيانات
    const body = await request.json();
    const validationResult = reportSchema.safeParse(body);
    
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { reportedUserId, reportedArticleId, reason, description } = validationResult.data;
    
    // التحقق من عدم تكرار البلاغ
    const existingReport = await db.report.findFirst({
      where: {
        reporterId: user.id,
        OR: [
          { reportedUserId },
          { reportedArticleId },
        ],
        status: 'PENDING',
      },
    });
    
    if (existingReport) {
      return errorResponse('لديك بلاغ قيد المراجعة على هذا المحتوى', 400);
    }
    
    // إنشاء البلاغ
    const report = await db.report.create({
      data: {
        reporterId: user.id,
        reportedUserId,
        reportedArticleId,
        reason,
        description,
        status: 'PENDING',
      },
      include: {
        reportedUser: {
          select: { id: true, name: true },
        },
        reportedArticle: {
          select: { id: true, title: true },
        },
      },
    });
    
    return successResponse(report, 'تم إرسال البلاغ بنجاح', 201);
  } catch (error) {
    console.error('Create report error:', error);
    return errorResponse('حدث خطأ أثناء إرسال البلاغ', 500);
  }
}
