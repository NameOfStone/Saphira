# سافیرا — ماشین‌حساب دوز اطفال

وب‌اپلیکیشن فارسی و راست‌به‌چپ برای محاسبه دوز و حجم فرآورده‌های مایع کودکان در رژیم‌های ثبت‌شده.

## شروع سریع

این پروژه استاتیک است و build step ندارد. برای اجرا، فایل‌ها را روی یک static host یا local HTTP server قرار دهید. برای فعال‌شدن Service Worker باید origin امن (HTTPS یا localhost) باشد.

## راهنمای توسعه

- دستورالعمل ایجنت‌ها: [AGENTS.md](AGENTS.md)
- معماری: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- ایمنی بالینی: [docs/CLINICAL_SAFETY.md](docs/CLINICAL_SAFETY.md)
- مدل داده: [docs/DATA_DICTIONARY.md](docs/DATA_DICTIONARY.md)
- منابع و تصمیم‌ها: [docs/RESEARCH_NOTES.md](docs/RESEARCH_NOTES.md)
- آزمون دستی: [QA_CHECKLIST.md](QA_CHECKLIST.md)

## آزمون

```bash
python scripts/validate.py
node --check assets/js/drug-data.js
node --check assets/js/app.js
node --check sw.js
node tests/drug-data.test.js
```

این بررسی‌ها سلامت ساختاری و فنی مشخصی را پوشش می‌دهند؛ به‌تنهایی دوزها یا اندیکاسیون‌ها را از نظر بالینی تأیید نمی‌کنند.
