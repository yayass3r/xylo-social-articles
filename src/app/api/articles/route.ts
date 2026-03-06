/**
 * API المقالات - زايلو
 * GET /api/articles - قائمة المقالات
 * POST /api/articles - إنشاء مقال جديد
 */

import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { createArticleSchema, articlesFilterSchema } from '@/lib/validators';
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  paginatedResponse,
  handleZodError,
} from '@/lib/api-response';
import { ARTICLES_PER_PAGE } from '@/lib/constants';

/**
 * GET - قائمة المقالات المنشورة
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // تحويل البارامترات
    const params = {
      page: searchParams.get('page') || '1',
      limit: searchParams.get('limit') || String(ARTICLES_PER_PAGE),
      category: searchParams.get('category') || undefined,
      author: searchParams.get('author') || undefined,
      search: searchParams.get('search') || undefined,
      sort: searchParams.get('sort') || 'newest',
    };
    
    // التحقق من البيانات
    const filter = articlesFilterSchema.parse(params);
    
    // بناء شروط البحث
    const where: Record<string, unknown> = {
      status: 'PUBLISHED', // فقط المقالات المنشورة
    };
    
    if (filter.category) {
      where.category = { slug: filter.category };
    }
    
    if (filter.author) {
      where.author = { id: filter.author };
    }
    
    if (filter.search) {
      where.OR = [
        { title: { contains: filter.search } },
        { content: { contains: filter.search } },
      ];
    }
    
    // ترتيب النتائج
    let orderBy: Record<string, unknown> = { createdAt: 'desc' };
    if (filter.sort === 'oldest') {
      orderBy = { createdAt: 'asc' };
    } else if (filter.sort === 'popular') {
      orderBy = { views: 'desc' };
    }
    
    // حساب العدد الإجمالي
    const total = await db.article.count({ where });
    
    // جلب المقالات
    const articles = await db.article.findMany({
      where,
      orderBy,
      skip: (filter.page - 1) * filter.limit,
      take: filter.limit,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        _count: {
          select: {
            gifts: true,
          },
        },
      },
    });
    
    return paginatedResponse(articles, filter.page, filter.limit, total);
  } catch (error) {
    console.error('Get articles error:', error);
    return errorResponse('حدث خطأ أثناء جلب المقالات', 500);
  }
}

/**
 * POST - إنشاء مقال جديد
 */
export async function POST(request: NextRequest) {
  try {
    // التحقق من المستخدم
    const user = await getCurrentUser();
    if (!user) {
      return unauthorizedResponse();
    }
    
    // التحقق من صلاحيات الكاتب
    if (user.role !== 'WRITER' && user.role !== 'ADMIN') {
      return errorResponse('يجب أن تكون كاتباً لإنشاء مقال', 403);
    }
    
    // قراءة البيانات
    const body = await request.json();
    
    // التحقق من صحة البيانات
    const validationResult = createArticleSchema.safeParse(body);
    if (!validationResult.success) {
      return handleZodError(validationResult.error);
    }
    
    const { title, content, excerpt, coverImage, categoryId } = validationResult.data;
    
    // إنشاء رابط فريد للمقال
    const slug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 100) + '-' + Date.now();
    
    // حساب وقت القراءة (كلمة واحدة = ثانيتين تقريباً)
    const wordCount = content.split(/\s+/).length;
    const readTime = Math.ceil(wordCount / 200); // 200 كلمة في الدقيقة
    
    // إنشاء المقال
    const article = await db.article.create({
      data: {
        title,
        slug,
        content,
        excerpt: excerpt || content.substring(0, 200),
        coverImage,
        authorId: user.id,
        categoryId: categoryId || null,
        readTime,
        status: 'DRAFT', // المقال يبدأ كمسودة
      },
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
    
    return successResponse(article, 'تم إنشاء المقال بنجاح', 201);
  } catch (error) {
    console.error('Create article error:', error);
    return errorResponse('حدث خطأ أثناء إنشاء المقال', 500);
  }
}
