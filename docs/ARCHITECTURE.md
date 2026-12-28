# معماری فنی سافیرا

## نمای کلی
سافیرا یک وب‌اپلیکیشن ایستا و PWA، فارسی و راست‌به‌چپ است. backend اختصاصی ندارد. ورودی بیمار در حافظه مرورگر پردازش می‌شود؛ تنها پوسته در `localStorage` نگهداری می‌شود. هیچ analytics، telemetry یا ارسال داده بیمار به سرویس ثالث تعریف نشده است.

## ساختار فعلی
```text
/
├── index.html
├── manifest.json
├── sw.js
├── icon.png
├── assets/
│   ├── css/app.css
│   └── js/
│       ├── data/                        # فایل داده مستقل برای هر دسته و سن
│       │   ├── drug-data.mjs             # تجمیع‌کننده دیتابیس
│       │   ├── antibiotic.mjs
│       │   ├── antipyretic.mjs
│       │   ├── respiratory.mjs
│       │   ├── gastro.mjs
│       │   ├── antifungal.mjs
│       │   ├── antihistamine.mjs
│       │   ├── injectable.mjs
│       │   ├── age-based.mjs
│       │   └── drug-data.mjs
│       ├── app.js                       # composition root و اتصال اجزا
│       ├── core/
│       │   └── formatters.mjs           # قالب‌بندی متن، اعداد و نتایج
│       ├── features/
│       │   ├── drug-search.mjs           # فیلتر جست‌وجو برای select بومی
│       │   ├── weight-mode.mjs           # انتخاب دارو/اندیکاسیون وزن‌محور
│       │   └── age-mode.mjs              # انتخاب دارو سن‌محور
│       └── calculators/
│           ├── weight-calculator.mjs     # مسیر محاسبه وزن‌محور
│           └── age-calculator.mjs        # مسیر محاسبه سن‌محور
├── docs/
│   ├── ARCHITECTURE.md
│   ├── CLINICAL_SAFETY.md
│   ├── DATA_DICTIONARY.md
│   ├── CLINICAL_DATA_PROVENANCE.md
│   ├── RESEARCH_NOTES.md
│   └── REFERENCES.md
├── scripts/validate.py
├── tests/
│   ├── drug-data.test.js
│   └── drug-search.test.mjs
└── .github/workflows/validate.yml
```

## مرز مسئولیت ماژول‌ها
- `index.html`: ساختار معنایی، فیلدها، tabها و نواحی پیام؛ فاقد inline JS/CSS.
- `app.css`: ظاهر، RTL، حالت روشن/تیره، واکنش‌گرایی و focus state.
- `data/*.mjs`: فقط داده؛ هر دسته در فایل جدا. `data/drug-data.mjs` همه دسته‌ها را بدون تغییر مقدار در یک object تجمیع می‌کند. فاقد DOM، event و محاسبه.
- `app.js`: composition root؛ گرفتن DOM، state مشترک، اتصال featureها، theme و Service Worker. منطق رژیم در این فایل قرار نمی‌گیرد.
- `core/formatters.mjs`: توابع نمایش؛ هیچ state یا انتخاب دارو را تغییر نمی‌دهند.
- `features/drug-search.mjs`: normalize و filter متن فارسی/عربی/انگلیسی؛ کنترل select بومی و حفظ انتخاب سازگار.
- `features/weight-mode.mjs`: بارگذاری دسته، انتخاب دارو، غلظت و اندیکاسیون و reset.
- `features/age-mode.mjs`: بارگذاری و انتخاب دارو و فرآورده سن‌محور.
- `calculators/*.mjs`: event handler و منطق محاسبه موجود؛ هر تغییر فرمول باید با golden test مستقل همراه شود.
- `sw.js`: cache نسخه‌دار پوسته و تمام ماژول‌های ضروری.

## قراردادهای اتصال
- `app.js` تنها محل ساخت state مشترک است و state را به featureها تزریق می‌کند.
- featureها به‌جای global mutable variables، از `state` و `DOM` تزریق‌شده استفاده می‌کنند.
- formatters فقط از طریق import استفاده می‌شوند.
- دیتابیس قبل از entry point با اسکریپت کلاسیک بارگذاری می‌شود؛ entry point با `type="module"` اجرا می‌شود.
- importها relative و بدون bundler هستند؛ مرورگرهای مدرن ES modules را native اجرا می‌کنند.
- هنگام افزودن/تغییر نام ماژول، import graph، `sw.js` و validator باید هم‌زمان به‌روزرسانی شوند.

## انتخاب دارو: فهرست + جست‌وجو
- select بومی HTML حفظ شده است؛ تمام داروهای دسته فعال در حالت بدون جست‌وجو قابل پیمایش‌اند.
- search input جداگانه فقط گزینه‌های select همان دسته/حالت را فیلتر می‌کند.
- تطبیق متن شامل نام اصلی، نام نمایشی و شناسه است؛ حروف عربی/فارسی ی/ک، ارقام فارسی/عربی و نیم‌فاصله normalize می‌شوند.
- انتخاب نهایی فقط با select انجام می‌شود؛ search به‌تنهایی دارویی را انتخاب نمی‌کند.
- اگر جست‌وجو گزینه انتخاب‌شده را از نتایج خارج کند، انتخاب پاک و رویداد change اجرا می‌شود تا state دارویی قبلی باقی نماند.
- خالی‌کردن جست‌وجو کل فهرست را برمی‌گرداند. جست‌وجوی وزن‌محور و سن‌محور مستقل است.

## کارایی و محدودیت ادعا
این refactor فایل entry point را از حدود 55 KB به حدود 6.5 KB کاهش داده و ماژول‌های workflow/calculator را جدا کرده است. این موضوع نگهداری، مرور diff و تست موضعی را ساده‌تر می‌کند؛ به‌تنهایی تضمین افزایش سرعت اجرا نیست. ES modules چند درخواست asset ایجاد می‌کنند، اما Service Worker آن‌ها را cache می‌کند. داده دارویی از یک فایل حدود 100 KB به ۹ فایل دسته‌بندی‌شده و یک تجمیع‌کننده کوچک تقسیم شده است؛ همه دسته‌ها فعلاً در شروع بارگذاری می‌شوند تا رفتار آفلاین و همگام‌بودن UI تغییر نکند. هیچ ادعای بهبود زمان بارگذاری یا روانی بدون اندازه‌گیری Lighthouse/Performance در دستگاه واقعی مطرح نمی‌شود.

## محدودیت‌های باز
- فایل داده دارویی بزرگ است؛ تقسیم آن به فایل‌های دسته‌ای فقط وقتی انجام شود که lazy loading و آزمون کامل سازگاری offline آماده باشد.
- موتور محاسبه هنوز در چند handler قدیمی پیاده شده؛ گام بعدی استخراج pure functions و golden tests برای هر dosing mode است. فرمول‌ها در این refactor تغییر داده نشده‌اند.
- evidence metadata برای تک‌تک رژیم‌ها هنوز کامل نیست؛ وضعیت دقیق در `CLINICAL_DATA_PROVENANCE.md` ثبت شده است.
- آزمون واقعی مرورگر/موبایل، صفحه‌خوان و offline باید جداگانه اجرا شود.

## مراجع معماری
MDN JavaScript Modules، MDN JavaScript Performance، MDN Lazy Loading، W3C ARIA APG، WCAG 2.2 و OWASP در `REFERENCES.md` فهرست شده‌اند.
