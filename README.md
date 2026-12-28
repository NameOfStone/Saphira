# سافیرا — ماشین‌حساب دوز اطفال

وب‌اپلیکیشن فارسی و راست‌به‌چپ برای محاسبه دوز و حجم فرآورده‌های مایع کودکان در رژیم‌های ثبت‌شده.

## شروع سریع
پروژه static است و build step یا backend ندارد. فایل‌ها را روی static host یا local HTTP server قرار دهید. Service Worker فقط روی HTTPS یا localhost فعال می‌شود. مرورگر باید از native ES modules پشتیبانی کند.

## معماری
- `assets/js/app.js`: composition root و اتصال اجزا
- `assets/js/core/`: formatterها
- `assets/js/features/`: انتخاب دارو و جست‌وجوی فهرست
- `assets/js/calculators/`: مسیرهای محاسبه موجود
- `assets/js/data/`: داده‌های مجزای هر دسته و سن؛ `drug-data.mjs` تجمیع‌کننده است
- `assets/css/app.css`: UI

## انتخاب دارو
فهرست native حفظ شده است. جست‌وجو فقط گزینه‌های همان دسته/حالت را فیلتر می‌کند؛ پاک‌کردن عبارت تمام گزینه‌ها را بازمی‌گرداند. انتخاب نهایی از فهرست انجام می‌شود و search انتخاب خودکار ندارد.

## اسناد توسعه
- [دستورالعمل ایجنت‌ها](AGENTS.md)
- [معماری](docs/ARCHITECTURE.md)
- [ایمنی بالینی](docs/CLINICAL_SAFETY.md)
- [ردیابی منابع بالینی](docs/CLINICAL_DATA_PROVENANCE.md)
- [مدل داده](docs/DATA_DICTIONARY.md)
- [یادداشت پژوهش](docs/RESEARCH_NOTES.md)
- [فهرست منابع](docs/REFERENCES.md)
- [چک‌لیست QA](QA_CHECKLIST.md)

## آزمون
```bash
python scripts/validate.py
node tests/drug-data.test.mjs
node tests/drug-search.test.mjs
node scripts/audit-provenance.mjs
```
این تست‌ها صحت ساختاری و جست‌وجو را بررسی می‌کنند؛ تأیید علمی تمام دوزها یا عملکرد واقعی در همه مرورگرها نیستند.
