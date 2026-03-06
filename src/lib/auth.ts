import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'
import { prisma } from './prisma'
import { User, UserRole } from '@prisma/client'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

// واجهة بيانات التوكن
export interface TokenPayload {
  userId: string
  email: string
  role: UserRole
}

// تشفير كلمة المرور
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

// التحقق من كلمة المرور
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// إنشاء توكن JWT
export function generateToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

// التحقق من التوكن
export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload
  } catch {
    return null
  }
}

// الحصول على المستخدم الحالي من الكوكيز
export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('auth_token')?.value
    
    if (!token) return null
    
    const payload = verifyToken(token)
    if (!payload) return null
    
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      include: { wallet: true }
    })
    
    return user
  } catch {
    return null
  }
}

// الحصول على المستخدم الحالي (مع التحقق من الصلاحيات)
export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('غير مصرح بالوصول - يرجى تسجيل الدخول')
  }
  if (user.isSuspended) {
    throw new Error('تم تعليق حسابك - يرجى التواصل مع الدعم')
  }
  return user
}

// التحقق من صلاحيات المسؤول
export async function requireAdmin(): Promise<User> {
  const user = await requireAuth()
  if (user.role !== 'ADMIN') {
    throw new Error('غير مصرح - هذه الميزة للمسؤولين فقط')
  }
  return user
}

// تعيين كوكيز التوكن
export async function setAuthCookie(token: string) {
  const cookieStore = await cookies()
  cookieStore.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7 // 7 أيام
  })
}

// حذف كوكيز التوكن
export async function clearAuthCookie() {
  const cookieStore = await cookies()
  cookieStore.delete('auth_token')
}
