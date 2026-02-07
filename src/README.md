# SMARTFIX - Smart Home Services Platform

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-5.5.3-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind"/>
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite" alt="Vite"/>
</div>

## 📋 نظرة عامة

**SMARTFIX** هو تطبيق ويب شامل للخدمات المنزلية يساعد المستخدمين في القاهرة، مصر على حجز مقدمي خدمات موثوقين لثمانية خدمات أساسية. التطبيق يتميز بتصميم عصري، واجهة مستخدم سلسة، ونظام إدارة أجهزة منزلية ذكية مع محاكاة في الوقت الفعلي.

## ✨ المميزات الرئيسية

### 🏠 خدمات منزلية متكاملة
- **8 خدمات أساسية:**
  - ⚡ أعمال الكهرباء
  - 🔧 أعمال السباكة
  - 🧹 تنظيف المنازل
  - 🌳 أعمال حدائق
  - 🎨 دهانات داخلية
  - ❄️ تصليح تكيفات
  - 🦟 مكافحة الحشرات
  - 🌀 تصليح غسالات

### 👥 نظام مزدوج للمستخدمين
- **مستخدمين (Users):**
  - تصفح مقدمي الخدمات (40+ مزود خدمة)
  - حجز الخدمات
  - نظام التقييمات والمراجعات
  - المفضلة
  - نظام التذكيرات
  - إدارة الأجهزة المنزلية

- **مزودي الخدمات (Providers):**
  - لوحة تحكم خاصة
  - إدارة الحجوزات
  - إحصائيات الأداء
  - التواصل مع العملاء

### 🏡 نظام إدارة الأجهزة المنزلية الذكية

#### 1. صفحة My Devices
- عرض جميع الأجهزة المنزلية
- إضافة أجهزة جديدة
- حذف الأجهزة
- معلومات تفصيلية لكل جهاز
- حالة الجهاز (Working, Needs Service, Off)

#### 2. صفحة Device Control
- **Power Control:** تشغيل/إيقاف الجهاز مع toggle switch
- **برامج وأوضاع التشغيل:**
  - Washing Machine: Cotton, Synthetic, Delicate, Quick, Eco, Heavy
  - Air Conditioner: Cool, Heat, Dry, Fan, Auto, Eco
  - TV: Movie, Sports, Gaming, Standard, Eco, Vivid
- **Device Stats:**
  - استهلاك الطاقة (Energy Usage)
  - آخر مزامنة (Last Sync)
  - حالة التشغيل (Status)
- **Activity Log:** سجل جميع الأنشطة والتغييرات
- **Device Information:** معلومات تفصيلية عن الجهاز

#### 3. صفحة Real-Time Simulation
- **محاكاة حية لـ 6 أنواع أجهزة:**
  - 🌀 Washing Machine
  - ❄️ Air Conditioner
  - 🍽️ Refrigerator
  - 📺 TV
  - 🍿 Microwave
  - 🚿 Water Heater
- **بيانات متغيرة كل ثانية:**
  - حالة التشغيل
  - درجات الحرارة
  - مستويات الطاقة
  - الأوضاع والبرامج
  - استهلاك الكهرباء

### 💬 نظام الرسائل والاتصال
- صفحة رسائل متكاملة
- شات بوت واتساب (يمين الشاشة من الأسفل)
- نظام إشعارات Toast جميلة

### 🎨 التصميم والواجهة
- **الألوان:**
  - أزرق فاتح (#4FC3F7)
  - أزرق داكن (#0288D1)
  - أصفر ذهبي (#FFB300)
  - أبيض وردي ناعم
- **الخط:** Poppins
- **التأثيرات:**
  - خلفيات متدرجة (Gradients)
  - رسوم متحركة ناعمة (0.5s)
  - تأثيرات hover احترافية
  - انتقالات سلسة

### 🔔 نظام التذكيرات
- إنشاء تذكيرات للخدمات
- تنبيهات مسبقة
- عرض التذكيرات القادمة
- تكامل مع Dashboard

### ⭐ نظام التقييمات
- تقييم بالنجوم (1-5)
- كتابة مراجعات
- عرض تقييمات المستخدمين الآخرين
- متوسط التقييمات لكل مزود خدمة

### 🔐 نظام المصادقة
- تسجيل دخول
- تسجيل حساب جديد
- تسجيل مزودي خدمات
- حماية الصفحات

### 📱 Responsive Design
- متوافق مع جميع الأجهزة
- قائمة جانبية للـ Desktop
- قائمة سفلية للـ Mobile
- تصميم متجاوب 100%

### 🎯 ميزات إضافية
- **Offline Indicator:** مؤشر الاتصال بالإنترنت
- **Toast Notifications:** إشعارات جميلة وسلسة
- **Favorite System:** نظام المفضلة
- **Search & Filter:** بحث وتصفية متقدمة
- **Form Validation:** تحقق من البيانات مع رسائل أصفر جميلة

## 🛠️ التقنيات المستخدمة

### Frontend
- **React 18.3.1** - مكتبة بناء الواجهات
- **TypeScript** - للأمان والـ Type Safety
- **React Router DOM** - للتنقل بين الصفحات
- **Tailwind CSS 4.0** - للتصميم

### UI Components & Icons
- **Lucide React** - مكتبة الأيقونات
- **Radix UI** - مكونات UI متقدمة
- **Sonner** - نظام Toast Notifications

### State Management
- **React Context API** - لإدارة الحالة العامة
- **Local Storage** - للتخزين المحلي

### Build Tools
- **Vite 5.4** - أداة البناء السريعة
- **ESLint** - لفحص الكود

## 📂 هيكل المشروع

```
SMARTFIX/
├── src/
│   ├── components/           # المكونات القابلة لإعادة الاستخدام
│   │   ├── ui/              # مكونات UI الأساسية
│   │   ├── Header.tsx       # الهيدر الرئيسي
│   │   ├── Footer.tsx       # الفوتر
│   │   ├── WhatsAppChatBot.tsx
│   │   ├── FavoriteButton.tsx
│   │   ├── AddDeviceDialog.tsx
│   │   └── ...
│   ├── pages/               # صفحات التطبيق
│   │   ├── LandingPage.tsx
│   │   ├── ServicePage.tsx
│   │   ├── ServicesOverview.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── ProviderDashboard.tsx
│   │   ├── DeviceControlPage.tsx      # 🆕 صفحة التحكم بالأجهزة
│   │   ├── DeviceSimulationPage.tsx   # 🆕 صفحة المحاكاة
│   │   ├── SetReminderPage.tsx
│   │   ├── MessagesPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── AboutPage.tsx
│   │   └── ContactPage.tsx
│   ├── context/             # Context للحالة العامة
│   │   └── AppContext.tsx
│   ├── styles/              # ملفات CSS
│   │   └── globals.css
│   ├── App.tsx              # المكون الرئيسي
│   └── main.tsx            # نقطة الدخول
├── public/                  # الملفات العامة
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 🚀 التثبيت والتشغيل

### المتطلبات
- Node.js 18+
- npm أو yarn

### خطوات التثبيت

1. **استنساخ المشروع:**
```bash
git clone <repository-url>
cd smartfix
```

2. **تثبيت الحزم:**
```bash
npm install
```

3. **تشغيل المشروع:**
```bash
npm run dev
```

4. **فتح المتصفح:**
افتح [http://localhost:5173](http://localhost:5173)

### أوامر إضافية

```bash
# بناء المشروع للإنتاج
npm run build

# معاينة البناء
npm run preview

# فحص الكود
npm run lint
```

## 📱 استخدام التطبيق

### للمستخدمين (Users)

1. **التسجيل/الدخول:**
   - اذهب إلى صفحة Login
   - سجل حساب جديد أو سجل دخول

2. **تصفح الخدمات:**
   - اذهب إلى Services
   - اختر نوع الخدمة
   - تصفح مقدمي الخدمات

3. **حجز خدمة:**
   - اضغط على "Book Now"
   - أدخل التفاصيل
   - أكد الحجز

4. **إدارة الأجهزة:**
   - اذهب إلى My Devices (من الـ Navbar أو Dashboard)
   - اضغط "Add Device"
   - أدخل معلومات الجهاز
   - اضغط "Control" للتحكم بالجهاز
   - اضغط "Simulate" لرؤية المحاكاة الحية

5. **التذكيرات:**
   - اذهب إلى Set Reminder
   - اختر الخدمة والتاريخ
   - احفظ التذكير

### لمزودي الخدمات (Providers)

1. **التسجيل:**
   - اذهب إلى Provider Register
   - أدخل المعلومات
   - سجل كمزود خدمة

2. **لوحة التحكم:**
   - الوصول إلى Provider Dashboard
   - مراجعة الحجوزات
   - إدارة الخدمات

## 🎨 دليل التصميم

### نظام الألوان
```css
/* الأزرق الرئيسي */
primary: #4FC3F7

/* الأزرق الداكن */
primary-dark: #0288D1

/* الأصفر الذهبي */
accent-yellow: #FFB300

/* Gradients */
gradient-primary: linear-gradient(135deg, #4FC3F7 0%, #0288D1 100%)
gradient-accent: linear-gradient(135deg, #FFB300 0%, #FFA000 100%)
```

### الخطوط
```css
font-family: 'Poppins', sans-serif;
```

### الأنيميشن
```css
transition: all 0.5s ease;
animation: fadeInUp 0.6s ease forwards;
```

## 🔒 الأمان والخصوصية

- تشفير البيانات الحساسة
- تخزين آمن في Local Storage
- حماية الصفحات بنظام المصادقة
- عدم جمع PII (Personally Identifiable Information)

## 📊 البيانات الوهمية

التطبيق يستخدم بيانات وهمية (Mock Data) لـ:
- 40+ مزود خدمة
- تقييمات ومراجعات
- رسائل
- تذكيرات

## 🌐 المتصفحات المدعومة

- Chrome (آخر إصدارين)
- Firefox (آخر إصدارين)
- Safari (آخر إصدارين)
- Edge (آخر إصدارين)

## 🔮 التطويرات المستقبلية

- [ ] تكامل مع Backend حقيقي
- [ ] نظام دفع إلكتروني
- [ ] إشعارات Push
- [ ] خريطة تفاعلية
- [ ] تطبيق Mobile (React Native)
- [ ] دعم لغات متعددة
- [ ] AI Chatbot متقدم
- [ ] نظام التتبع المباشر للخدمات

## 🤝 المساهمة

المشروع مفتوح للمساهمات! يرجى:
1. عمل Fork للمشروع
2. إنشاء Branch جديد
3. إضافة التعديلات
4. عمل Pull Request

## 📄 الترخيص

MIT License - يمكنك استخدام المشروع بحرية

## 👨‍💻 المطور

تم تطوير هذا المشروع بواسطة فريق SMARTFIX

## 📞 التواصل

- Email: support@smartfix.com
- Phone: +20 123 456 7890
- WhatsApp: متاح من خلال الشات بوت

---

<div align="center">
  <p>صُنع بـ ❤️ في القاهرة، مصر</p>
  <p>© 2025 SMARTFIX. جميع الحقوق محفوظة.</p>
</div>
