# SMARTFIX - مشروع الخدمات المنزلية الذكية

## 🎯 نظرة عامة على المشروع

**SMARTFIX** هو تطبيق ويب شامل ومتكامل لإدارة الخدمات المنزلية في القاهرة، مصر. يوفر منصة موحدة للمستخدمين والموردين لحجز وإدارة 8 أنواع من الخدمات المنزلية الأساسية.

---

## 📋 قائمة الخدمات الـ 8

1. ⚡ **أعمال الكهرباء** (Electrician)
2. 🔧 **أعمال السباكة** (Plumber)
3. 🧹 **تنظيف المنازل** (Cleaning)
4. 🌳 **أعمال الحدائق** (Garden)
5. 🎨 **دهانات داخلية** (Painting)
6. ❄️ **تصليح تكيفات** (AC Repair)
7. 🐛 **مكافحة الحشرات** (Pest Control)
8. 🌀 **تصليح غسالات** (Washing Machine Repair)

---

## 🏗️ هيكل المشروع

```
SMARTFIX/
│
├── /components/                 # المكونات الرئيسية
│   ├── Header.tsx              # شريط التنقل العلوي
│   ├── Footer.tsx              # التذييل
│   ├── WhatsAppChatBot.tsx     # شات بوت واتساب
│   ├── OfflineIndicator.tsx    # مؤشر الاتصال بالإنترنت
│   ├── FavoriteButton.tsx      # زر الإعجاب
│   ├── MessageDialog.tsx       # نافذة الرسائل
│   ├── PaymentDialog.tsx       # نافذة الدفع
│   ├── AddDeviceDialog.tsx     # نافذة إضافة جهاز
│   │
│   ├── /ui/                    # مكونات واجهة المستخدم
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── textarea.tsx
│   │   └── ... (40+ مكون UI)
│   │
│   └── /figma/                 # مكونات Figma
│       └── ImageWithFallback.tsx
│
├── /pages/                      # صفحات التطبيق
│   ├── LandingPage.tsx         # الصفحة الرئيسية
│   ├── ServicesOverview.tsx    # عرض جميع الخدمات
│   ├── ServicePage.tsx         # صفحة خدمة معينة
│   ├── LoginPage.tsx           # تسجيل الدخول/التسجيل
│   ├── DashboardPage.tsx       # لوحة تحكم المستخدمين
│   ├── ProviderDashboard.tsx   # لوحة تحكم الموردين
│   ├── ProviderRegisterPage.tsx # تسجيل موردين جدد
│   ├── SetReminderPage.tsx     # صفحة التذكيرات
│   ├── MessagesPage.tsx        # صفحة الرسائل
│   ├── AboutPage.tsx           # صفحة من نحن
│   ├── ContactPage.tsx         # صفحة اتصل بنا
│   ├── DeviceSimulationPage.tsx # محاكاة الأجهزة الذكية
│   └── DeviceControlPage.tsx   # التحكم في الأجهزة
│
├── /context/                    # إدارة الحالة
│   └── AppContext.tsx          # السياق العام للتطبيق
│
├── /styles/                     # الأنماط
│   └── globals.css             # الأنماط العامة
│
└── App.tsx                      # المكون الرئيسي

```

---

## 🎨 نظام التصميم

### الألوان الأساسية
- **اللون الأساسي**: `#4FC3F7` (أزرق فاتح)
- **اللون الثانوي**: `#0288D1` (أزرق داكن)
- **لون التحذير**: `#FFB300` (أصفر ذهبي)
- **الخلفية**: `#FFFFFF` (أبيض)
- **الرمادي الناعم**: `#F5F5F5`

### الخطوط
- **الخط الأساسي**: Poppins
- **أوزان الخطوط**: 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)

### التأثيرات البصرية
- ✅ خلفيات متدرجة (Gradients)
- ✅ ظلال ناعمة (Soft Shadows)
- ✅ رسوم متحركة بمدة 0.5 ثانية للـ Hover
- ✅ تأثيرات Fade-in و Slide-up
- ✅ تصميم Responsive كامل

---

## 🎯 الميزات الرئيسية

### 1. نظام المستخدمين (Users)
- ✅ تسجيل الدخول والتسجيل
- ✅ لوحة تحكم شخصية
- ✅ إضافة المفضلات (Favorites)
- ✅ نظام التذكيرات (Reminders)
- ✅ إدارة الرسائل
- ✅ نظام المراجعات والتقييمات
- ✅ إدارة الأجهزة المنزلية الذكية

### 2. نظام الموردين (Providers)
- ✅ تسجيل مقدمي الخدمات
- ✅ لوحة تحكم مخصصة
- ✅ إدارة المواعيد
- ✅ استلام الرسائل من العملاء
- ✅ عرض التقييمات والمراجعات
- ✅ 40 مقدم خدمة موزعين على 8 خدمات

### 3. نظام إدارة الأجهزة المنزلية الذكية
#### أ) صفحة التحكم (Device Control)
- ✅ تشغيل/إيقاف الأجهزة
- ✅ تغيير البرامج/الأوضاع
- ✅ عرض استهلاك الطاقة
- ✅ سجل النشاطات (Activity Log)
- ✅ معلومات الجهاز التفصيلية

#### ب) صفحة المحاكاة (Simulation)
- ✅ **6 أنواع أجهزة مدعومة**:
  1. **Washing Machine**: حرارة الماء، مستوى الماء، سرعة الدوران، مدة الدورة
  2. **Air Conditioner**: الوضع، درجة الحرارة، سرعة المروحة، استهلاك الطاقة
  3. **Refrigerator**: حرارة الثلاجة/الفريزر، مستوى التبريد، حالة الباب
  4. **TV**: مستوى الصوت، السطوع، الاتصال بالإنترنت
  5. **Microwave**: مستوى الطاقة، درجة الحرارة، المؤقت
  6. **Water Heater**: حرارة الماء، ضغط الماء، الوضع

- ✅ محاكاة في الوقت الفعلي (تحديث كل ثانية)
- ✅ أيقونات ديناميكية حسب نوع البيانات
- ✅ مؤشر "Live" مع نقطة خضراء نابضة

### 4. ميزات إضافية
- ✅ شات بوت واتساب في الأسفل يمين الصفحة
- ✅ مؤشر الاتصال بالإنترنت
- ✅ نظام Toast Notifications جميل
- ✅ نظام Validation برسائل صفراء جميلة
- ✅ نظام المفضلات مع تزامن localStorage
- ✅ تصميم Mobile-First كامل

---

## 🗂️ البيانات

### عدد مقدمي الخدمات (40 مقدم خدمة)
- Electrician: 5 موردين
- Plumber: 5 موردين
- Cleaning: 5 موردين
- Garden: 5 موردين
- Painting: 5 موردين
- AC Repair: 5 موردين
- Pest Control: 5 موردين
- Washing Machine Repair: 5 موردين

### معلومات كل مورد
```typescript
{
  id: string
  name: string
  serviceType: string
  city: string (القاهرة)
  contact: string
  experience: number (3-12 سنة)
  photo: string (UI Avatars)
  rating: number (4.5-4.9)
  reviews: Review[]
}
```

---

## 🚀 التقنيات المستخدمة

### Frontend
- ⚛️ **React 18** with TypeScript
- 🎨 **Tailwind CSS 4.0**
- 🎭 **Motion/React** (Framer Motion) للرسوم المتحركة
- 🔄 **React Router v6** للتنقل
- 📦 **Context API** لإدارة الحالة
- 🍞 **Sonner** للـ Toast Notifications
- 🎨 **Lucide React** للأيقونات

### UI Components
- 40+ مكون UI من shadcn/ui
- مكونات مخصصة للتطبيق

---

## 📱 صفحات التطبيق الـ 13

1. **Landing Page** - الصفحة الرئيسية
2. **Services Overview** - عرض جميع الخدمات
3. **Service Page** - صفحة خدمة معينة (40 مورد)
4. **Login/Register** - تسجيل الدخول والتسجيل
5. **User Dashboard** - لوحة تحكم المستخدمين
6. **Provider Dashboard** - لوحة تحكم الموردين
7. **Provider Register** - تسجيل موردين جدد
8. **Set Reminder** - إضافة تذكيرات
9. **Messages** - الرسائل
10. **About** - من نحن
11. **Contact** - اتصل بنا
12. **Device Simulation** - محاكاة الأجهزة
13. **Device Control** - التحكم في الأجهزة

---

## 🎯 التنقل في التطبيق

### Header Navigation
- Home
- Services (للمستخدمين فقط)
- About
- Contact
- Dashboard / Provider Dashboard
- **My Devices** (للمستخدمين فقط)
- Login/Logout

### Dashboard Sidebar
- Dashboard
- Set Reminder
- My Messages
- My Reviews
- Settings
- **My Device**

### Mobile Bottom Navigation
- Home
- Reminders
- Devices
- Reviews
- Settings

---

## 💾 إدارة البيانات

### localStorage Keys
```javascript
'homeservices_providers'   // بيانات الموردين
'homeservices_reminders'   // التذكيرات
'homeservices_user'        // بيانات المستخدم
'homeservices_favorites'   // المفضلات
'homeservices_devices'     // الأجهزة المنزلية
```

---

## 🎨 أمثلة على التأثيرات البصرية

### CSS Classes المخصصة
```css
.gradient-primary      /* تدرج أزرق */
.gradient-accent       /* تدرج ثانوي */
.card-shadow          /* ظل البطاقات */
.hover-lift           /* رفع عند Hover */
.btn-shadow           /* ظل الأزرار */
.animate-fade-in-up   /* تأثير الظهور */
.animate-delay-100    /* تأخير 100ms */
```

---

## ✅ حالة المشروع

### مكتمل 100%
- ✅ جميع الصفحات الـ 13
- ✅ جميع المكونات
- ✅ نظام الأجهزة الذكية الكامل
- ✅ نظام التحكم والمحاكاة
- ✅ التصميم Responsive
- ✅ رسائل Validation جميلة
- ✅ نظام المفضلات
- ✅ نظام التذكيرات
- ✅ نظام الرسائل
- ✅ نظام المراجعات
- ✅ شات بوت واتساب
- ✅ مؤشر الاتصال
- ✅ 40 مقدم خدمة

---

## 🎉 ملخص

**SMARTFIX** هو تطبيق ويب كامل ومتكامل لإدارة الخدمات المنزلية في القاهرة. يتضمن:

- 📱 **13 صفحة** كاملة وجاهزة
- 👥 **نظامين منفصلين** (Users & Providers)
- 🏠 **8 أنواع خدمات** منزلية
- 👨‍🔧 **40 مقدم خدمة** موزعين
- 🏠 **نظام إدارة الأجهزة الذكية** كامل
- 🎮 **صفحتين للتحكم والمحاكاة** مع 6 أنواع أجهزة
- 📱 **تصميم Responsive** كامل
- 🎨 **تصميم عصري** بألوان متناسقة
- ✨ **رسوم متحركة** ناعمة
- 💾 **LocalStorage** لحفظ البيانات

---

## 🔗 الروابط المهمة

```typescript
// Routes
'/'                          // Landing Page
'/services'                  // Services Overview
'/service/:serviceType'      // Service Page
'/login'                     // Login/Register
'/dashboard'                 // User Dashboard
'/provider-dashboard'        // Provider Dashboard
'/provider-register'         // Provider Registration
'/set-reminder'             // Set Reminders
'/messages'                 // Messages
'/about'                    // About Page
'/contact'                  // Contact Page
'/device-simulation/:id'    // Device Simulation
'/device-control/:id'       // Device Control
```

---

## 📝 ملاحظات مهمة

1. المشروع **متكامل 100%** ولا ينقصه شيء
2. جميع الميزات **تعمل بشكل كامل**
3. التصميم **Responsive** على جميع الشاشات
4. البيانات محفوظة في **localStorage**
5. رسائل الـ Validation باللون **الأصفر** (#FFB300)
6. زر My Devices في الـ Header **يعمل بشكل صحيح**
7. نظام الأجهزة الذكية **كامل ومتكامل**

---

## 🎊 المشروع جاهز للاستخدام!

التطبيق كامل ومتكامل وجاهز للعرض والاستخدام بدون أي نواقص! 🚀✨
