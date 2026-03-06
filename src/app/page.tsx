'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  PenTool, 
  BookOpen, 
  Gift, 
  Wallet, 
  Users, 
  TrendingUp,
  Star,
  Heart,
  Diamond,
  Trophy,
  Crown,
  Sparkles,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Shield,
  CreditCard,
  ArrowRight,
  Check
} from 'lucide-react'

// بيانات تجريبية للهدايا
const giftsData = [
  { id: '1', name: 'وردة حمراء', nameAr: 'وردة حمراء', icon: '🌹', coinCost: 10, diamondValue: 8 },
  { id: '2', name: 'قلب', nameAr: 'قلب', icon: '❤️', coinCost: 20, diamondValue: 16 },
  { id: '3', name: 'نجمة', nameAr: 'نجمة', icon: '⭐', coinCost: 50, diamondValue: 40 },
  { id: '4', name: 'ماسة', nameAr: 'ماسة', icon: '💎', coinCost: 100, diamondValue: 80 },
  { id: '5', name: 'كأس', nameAr: 'كأس', icon: '🏆', coinCost: 200, diamondValue: 160 },
  { id: '6', name: 'تاج', nameAr: 'تاج', icon: '👑', coinCost: 500, diamondValue: 400 },
]

// بيانات تجريبية للمقالات
const articlesData = [
  {
    id: '1',
    title: 'مستقبل الذكاء الاصطناعي في العالم العربي',
    excerpt: 'كيف يغير الذكاء الاصطناعي مشهد التكنولوجيا في المنطقة العربية وما هي الفرص المتاحة...',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    author: { name: 'أحمد محمد', avatar: null },
    category: { name: 'تقنية', slug: 'technology' },
    views: 1250,
    readTime: 5,
    giftsCount: 45,
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    title: 'رحلة عبر تاريخ الأدب العربي',
    excerpt: 'نستعرض في هذا المقال أبرز المحطات في تاريخ الأدب العربي من العصر الجاهلي حتى العصر الحديث...',
    coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
    author: { name: 'سارة علي', avatar: null },
    category: { name: 'ثقافة', slug: 'culture' },
    views: 890,
    readTime: 8,
    giftsCount: 32,
    createdAt: new Date('2024-01-14')
  },
  {
    id: '3',
    title: 'أسرار الطبخ الصحي: وصفات من المطبخ المتوسطي',
    excerpt: 'اكتشف أسرار المطبخ المتوسطي الصحي ووصفات شهية ستجعل وجباتك أكثر متعة وفائدة...',
    coverImage: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800',
    author: { name: 'نور الدين', avatar: null },
    category: { name: 'طعام', slug: 'food' },
    views: 2100,
    readTime: 6,
    giftsCount: 78,
    createdAt: new Date('2024-01-13')
  },
  {
    id: '4',
    title: 'دليلك الشامل للسفر إلى اليابان',
    excerpt: 'كل ما تحتاج معرفته قبل السفر إلى اليابان، من الأماكن السياحية إلى العادات والتقاليد...',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
    author: { name: 'ليلى أحمد', avatar: null },
    category: { name: 'سفر', slug: 'travel' },
    views: 1560,
    readTime: 10,
    giftsCount: 56,
    createdAt: new Date('2024-01-12')
  },
]

// بيانات باقات العملات
const coinPackages = [
  { coins: 100, price: 0.99, bonus: 0, popular: false },
  { coins: 500, price: 4.49, bonus: 50, popular: false },
  { coins: 1000, price: 8.99, bonus: 150, popular: true },
  { coins: 2500, price: 19.99, bonus: 500, popular: false },
  { coins: 5000, price: 34.99, bonus: 1500, popular: false },
  { coins: 10000, price: 59.99, bonus: 4000, popular: false },
]

// إحصائيات المنصة
const stats = [
  { label: 'مقالات منشورة', value: '12,500+', icon: BookOpen },
  { label: 'كاتب نشط', value: '3,200+', icon: PenTool },
  { label: 'قارئ شهرياً', value: '150K+', icon: Users },
  { label: 'هدية مرسلة', value: '89K+', icon: Gift },
]

// خطوات كيف يعمل
const howItWorks = [
  {
    step: 1,
    title: 'اقرأ المحتوى',
    description: 'استكشف آلاف المقالات المتنوعة في مختلف المجالات من كتاب متميزين',
    icon: BookOpen
  },
  {
    step: 2,
    title: 'أرسل هدية',
    description: 'عندما يعجبك مقال، أرسل هدية افتراضية للكاتب كتقدير لجهوده',
    icon: Gift
  },
  {
    step: 3,
    title: 'ادعم الكاتب',
    description: 'الهدية تتحول إلى أرباح حقيقية للكاتب يستطيع سحبها لحسابه البنكي',
    icon: Wallet
  },
]

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  // تأثيرات حركية للهدايا
  const giftIcons = ['🌹', '❤️', '⭐', '💎', '🏆', '👑']
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % articlesData.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">ز</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-l from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                زايلو
              </span>
            </div>

            {/* Navigation - Desktop */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#" className="text-slate-600 hover:text-violet-600 transition-colors font-medium">
                الرئيسية
              </Link>
              <Link href="#" className="text-slate-600 hover:text-violet-600 transition-colors font-medium">
                استكشاف
              </Link>
              <Link href="#" className="text-slate-600 hover:text-violet-600 transition-colors font-medium">
                الكتاب
              </Link>
              <Link href="#" className="text-slate-600 hover:text-violet-600 transition-colors font-medium">
                الفئات
              </Link>
            </nav>

            {/* Auth Buttons - Desktop */}
            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" className="text-slate-600">
                تسجيل الدخول
              </Button>
              <Button className="bg-gradient-to-l from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white">
                ابدأ الكتابة
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 py-4">
            <div className="max-w-7xl mx-auto px-4 space-y-4">
              <Link href="#" className="block py-2 text-slate-600 hover:text-violet-600">الرئيسية</Link>
              <Link href="#" className="block py-2 text-slate-600 hover:text-violet-600">استكشاف</Link>
              <Link href="#" className="block py-2 text-slate-600 hover:text-violet-600">الكتاب</Link>
              <Link href="#" className="block py-2 text-slate-600 hover:text-violet-600">الفئات</Link>
              <div className="pt-4 border-t border-slate-200 flex gap-3">
                <Button variant="outline" className="flex-1">تسجيل الدخول</Button>
                <Button className="flex-1 bg-gradient-to-l from-violet-600 to-indigo-600 text-white">ابدأ الكتابة</Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-bl from-violet-50 via-transparent to-indigo-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-violet-200 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30 animate-pulse" />
        
        {/* Floating Gifts Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {giftIcons.map((icon, i) => (
            <div
              key={i}
              className="absolute text-4xl animate-bounce"
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`
              }}
            >
              {icon}
            </div>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-violet-100 text-violet-700 border-violet-200 px-4 py-1">
            <Sparkles className="w-4 h-4 ml-1" />
            منصة جديدة لدعم الكتاب
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6">
            اقرأ، تفاعل،
            <span className="block bg-gradient-to-l from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              ادعم الكتّاب
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-10">
            منصة زايلو تجمع بين جودة المحتوى المكتوب ونظام دعم مالي لحظي. 
            اقرأ مقالات رائعة وأرسل هدايا افتراضية للكتّاب الذين تقدّر أعمالهم.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-gradient-to-l from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-violet-500/25">
              <BookOpen className="w-5 h-5 ml-2" />
              استكشف المقالات
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-xl border-2">
              <PenTool className="w-5 h-5 ml-2" />
              ابدأ الكتابة
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <stat.icon className="w-8 h-8 text-violet-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">مقالات مميزة</h2>
              <p className="text-slate-600">اكتشف أحدث المقالات من أفضل الكتّاب</p>
            </div>
            <Link href="#" className="hidden md:flex items-center text-violet-600 hover:text-violet-700 font-medium">
              عرض الكل
              <ChevronLeft className="w-5 h-5 mr-1" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {articlesData.map((article) => (
              <Card key={article.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-white/90 text-slate-700 hover:bg-white">
                      {article.category.name}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/50 text-white px-2 py-1 rounded-full text-sm">
                    <Gift className="w-4 h-4" />
                    {article.giftsCount}
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <h3 className="font-bold text-lg text-slate-900 line-clamp-2 group-hover:text-violet-600 transition-colors">
                    {article.title}
                  </h3>
                </CardHeader>
                <CardContent className="pb-2">
                  <p className="text-slate-500 text-sm line-clamp-2">{article.excerpt}</p>
                </CardContent>
                <CardFooter className="pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-violet-100 text-violet-600 text-xs">
                          {article.author.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-slate-600">{article.author.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        {article.readTime} د
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {article.views}
                      </span>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="#" className="inline-flex items-center text-violet-600 hover:text-violet-700 font-medium">
              عرض الكل
              <ChevronLeft className="w-5 h-5 mr-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gifts Section */}
      <section className="py-20 bg-gradient-to-b from-violet-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">الهدايا الافتراضية</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              أرسل هدايا افتراضية للكتّاب كتقدير لجهودهم. كل هدية تتحول إلى أرباح حقيقية للكاتب!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {giftsData.map((gift) => (
              <div
                key={gift.id}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer border border-slate-100 hover:border-violet-200 group"
              >
                <div className="text-5xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
                  {gift.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{gift.nameAr}</h3>
                <div className="flex items-center justify-center gap-1 text-violet-600 font-bold">
                  <span className="text-lg">{gift.coinCost}</span>
                  <span className="text-sm">عملة</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">كيف يعمل زايلو؟</h2>
            <p className="text-slate-600 text-lg">ثلاث خطوات بسيطة للبدء</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-3xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-violet-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -left-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-violet-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coin Packages */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">اشترِ عملات</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              اختر الباقة المناسبة لك وابدأ في دعم الكتّاب المفضلين لديك
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {coinPackages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer border-2 ${
                  pkg.popular ? 'border-violet-500 ring-2 ring-violet-200' : 'border-slate-100 hover:border-violet-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-l from-violet-600 to-indigo-600 text-white">
                      الأكثر مبيعاً
                    </Badge>
                  </div>
                )}
                <div className="text-4xl font-bold text-violet-600 mb-2">
                  {pkg.coins.toLocaleString()}
                </div>
                <div className="text-sm text-slate-500 mb-3">عملة</div>
                {pkg.bonus > 0 && (
                  <div className="text-green-600 text-sm mb-2 font-medium">
                    +{pkg.bonus} مكافأة!
                  </div>
                )}
                <div className="text-2xl font-bold text-slate-900 mb-4">
                  ${pkg.price}
                </div>
                <Button 
                  className={`w-full ${
                    pkg.popular 
                      ? 'bg-gradient-to-l from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  شراء
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Writers Section */}
      <section className="py-20 bg-gradient-to-br from-violet-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-white/10 text-white border-white/20">
                للكتّاب
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                اكتب واكسب من محتواك
              </h2>
              <p className="text-xl text-violet-200 mb-8">
                انضم إلى مجتمع زايلو من الكتّاب المبدعين. اكتب مقالات في مجالات متعددة واحصل على دعم مالي مباشر من قرائك.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'محفظة رقمية لاستلام الأرباح',
                  'نظام تحقق KYC آمن',
                  'سحب الأرباح للحساب البنكي',
                  'تحليلات مفصلة لمقالاتك',
                  'عمولة منخفضة 30% فقط'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="bg-white text-violet-900 hover:bg-violet-50 px-8 py-6 text-lg rounded-xl">
                <PenTool className="w-5 h-5 ml-2" />
                ابدأ الكتابة الآن
              </Button>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-full flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-violet-200">محفظة الكاتب</div>
                    <div className="text-2xl font-bold">2,450 💎</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-violet-200">إجمالي الأرباح</span>
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="text-2xl font-bold">$122.50</div>
                  </div>

                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-violet-200">الهدايا المستلمة</span>
                      <Gift className="w-5 h-5 text-pink-400" />
                    </div>
                    <div className="text-2xl font-bold">156 هدية</div>
                  </div>

                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-violet-200">المقالات المنشورة</span>
                      <BookOpen className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="text-2xl font-bold">12 مقال</div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl animate-bounce">
                <div className="text-3xl">💎</div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl animate-pulse">
                <div className="text-3xl">🏆</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">أمان وثقة</h2>
            <p className="text-slate-600 text-lg">نحرص على حماية بياناتك ومعاملاتك المالية</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">تشفير SSL</h3>
              <p className="text-slate-600">جميع اتصالاتك مشفرة ومحمية بأحدث تقنيات الأمان</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Stripe آمن</h3>
              <p className="text-slate-600">معالجة المدفوعات عبر Stripe، الشركة الرائدة عالمياً</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">تحقق KYC</h3>
              <p className="text-slate-600">نظام تحقق من الهوية للكتّاب لضمان شفافية المعاملات</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-l from-violet-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            جاهز للبدء؟
          </h2>
          <p className="text-xl text-violet-100 mb-10">
            انضم إلى آلاف القراء والكتّاب على منصة زايلو اليوم
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-white text-violet-600 hover:bg-violet-50 px-8 py-6 text-lg rounded-xl">
              إنشاء حساب مجاني
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
              معرفة المزيد
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Logo & Description */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">ز</span>
                </div>
                <span className="text-2xl font-bold">زايلو</span>
              </div>
              <p className="text-slate-400 mb-4">
                منصة مقالات اجتماعية تجمع بين جودة المحتوى ونظام الدعم المالي للكتّاب.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-violet-600 transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-violet-600 transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">الرئيسية</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">استكشاف</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">الكتّاب</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">الفئات</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold mb-4">قانوني</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">الشروط والأحكام</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">سياسة الخصوصية</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">سياسة ملفات تعريف الارتباط</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">الترخيص</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">مركز المساعدة</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">الأسئلة الشائعة</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">اتصل بنا</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">الإبلاغ عن مشكلة</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-400">
              © {new Date().getFullYear()} زايلو. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Eye Icon Component
function Eye({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  )
}
