/**
 * API مقال واحد - زايلو
 * GET /api/articles/[slug] - مقال واحد
 * PUT /api/articles/[slug] - تحديث مقال
 * DELETE /api/articles/[slug] - حذف مقال
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { updateArticleSchema } from '@/lib/validators';
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  forbiddenResponse,
  notFoundResponse,
  handleZodError,
} from '@/lib/api-response';
import { ERROR_MESSAGES } from '@/lib/constants';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

/**
 * GET - مقال واحد
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    
    const article = await db.article.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
            bio: true,
          },
        },
        category: true,
        gifts: {
          include: {
            gift: true,
            sender: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        _count: {
          select: {
            gifts: true,
          },
        },
      },
    });
    
    if (!article) {
      return notFoundResponse(ERROR_MESSAGES.ARTICLE_NOT_FOUND);
    }
    
    // زيادة عدد المشاهدات للمقالات المنشورة فقط
    if (article.status === 'PUBLISHED') {
      await db.article.update({
        where: { id: article.id },
        data: { views: { increment: 1 } },
      });
    }
    
    // إرجاع المقال
    return successResponse({
      ...article,
      views: article.views + 1, // إضافة المشاهدة الحالية
    });
  } catch (error) {
    console.error('Get article error:', error);
    return errorResponse('حدث خطأ أثناء جلب المقال', 500);
  }
}

/**
 * PUT - تحديث مقال
 */
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // البحث عن المقال
    const article = await db.article.findUnique({
      where: { slug },
    });
    
    if (!article) {
      return notFoundResponse(ERROR_MESSAGES.ARTICLE_NOT_FOUND);
    }
    
    // التحقق من الملكية أو صلاحيات المسؤول
    if (article.authorId !== user.id && user.role !== 'ADMIN') {
      return forbiddenResponse();
    }
    
    // قراءة وتحقق من البيانات
    const body = await request.json();
    const validationResult = updateArticleSchema.safeParse(body);
    
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const updateData = validationResult.data;
    
    // إعادة حساب وقت القراءة إذا تم تغيير المحتوى
    if (updateData.content) {
      const wordCount = updateData.content.split(/\s+/).length;
      (updateData as Record<string, unknown>).readTime = Math.ceil(wordCount / 200);
    }
    
    // تحديث المقال
    const updatedArticle = await db.article.update({
      where: { id: article.id },
      data: updateData,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        category: true,
      },
    });
    
    return successResponse(updatedArticle, 'تم تحديث المقال بنجاح');
  } catch (error) {
    console.error('Update article error:', error);
    return errorResponse('حدث خطأ أثناء تحديث المقال', 500);
  }
}

/**
 * DELETE - حذف مقال
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const user = await getCurrentUser();
    
    if (!user) {
      return unauthorizedResponse();
    }
    
    // البحث عن المقال
    const article = await db.article.findUnique({
      where: { slug },
    });
    
    if (!article) {
      return notFoundResponse(ERROR_MESSAGES.ARTICLE_NOT_FOUND);
    }
    
    // التحقق من الملكية أو صلاحيات المسؤول
    if (article.authorId !== user.id && user.role !== 'ADMIN') {
      return forbiddenResponse();
    }
    
    // حذف المقال
    await db.article.delete({
      where: { id: article.id },
    });
    
    return successResponse(null, 'تم حذف المقال بنجاح');
  } catch (error) {
    console.error('Delete article error:', error);
    return errorResponse('حدث خطأ أثناء حذف المقال', 500);
  }
}
