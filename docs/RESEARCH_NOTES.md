# خلاصه پژوهش و تصمیم‌های طراحی

این یادداشت، منابع کلیدی بررسی‌شده و اقدام‌های متناظر در سافیرا را ثبت می‌کند. منابع علمی، استانداردها و راهنماهای رسمی از مقالات عمومی طراحی وزن بیشتری دارند.

## ۱. ایمنی محاسبات و خطاهای دارویی کودکان

### Systematic review: CPOE medication errors in pediatrics
- عنوان: *Factors contributing to medication errors made when using computerized order entry in pediatrics: a systematic review*.
- یافته‌های کلیدی: خطاهای dropdown، هشدارهای نامناسب/ناکافی، نبود دوز مناسب برای فرآورده، و ضعف‌های طراحی سیستم از عوامل گزارش‌شده‌اند.
- اقدام در سافیرا: حذف dropdown ناخواسته وزن، guard برای داده‌های غلظت/دوز ناقص، ثبت چک‌لیست مرزهای سن و غلظت، و حفظ امکان بررسی دستی خروجی.
- منبع: https://pmc.ncbi.nlm.nih.gov/articles/PMC7646858/

### Systematic review: pediatric dose errors and CPOE-CDS
- عنوان: *Use of Computerized Physician Order Entry with Clinical Decision Support to Prevent Dose Errors in Pediatric Medication Orders: A Systematic Review* (2024).
- یافته‌های کلیدی: dose-range checks، dose calculators و frequency checks در مطالعات رایج‌اند؛ ۸ مطالعه کاهش معنادار خطا گزارش کردند، اما طراحی و عوامل انسانی همچنان مهم‌اند.
- اقدام: افزودن تست ساختاری داده و برنامه‌ریزی برای تست‌های واحد فرمول و مرزهای سقف دوز؛ این مرحله جایگزین clinical review نیست.
- منبع: https://pubmed.ncbi.nlm.nih.gov/38243105/

### PEDeDose clinical decision support tool
- عنوان: *Description of a clinical decision support tool with integrated dose calculator for paediatrics*.
- یافته‌های کلیدی: کنترل تغییرات داده، unit testing، integration testing، manual testing، ثبت رخدادهای محاسبه و آزمون کاربردپذیری چنددستگاهی بخشی از رویکرد ایمنی گزارش‌شده‌اند.
- اقدام: جداکردن دیتابیس از UI، افزودن آزمون یکپارچگی داده، چک‌لیست تست دستی و ثبت ریسک‌های باز.
- منبع: https://pmc.ncbi.nlm.nih.gov/articles/PMC8821055/

## ۲. طراحی هشدار و رابط تصمیم‌یار

### Horsky et al., 2013
- عنوان: *Design of decision support interventions for medication prescribing*.
- یافته‌های کلیدی: فقط هشدارهای با شدت بالا باید مزاحم workflow شوند؛ هشدارهای کم‌اهمیت باید کم‌مزاحمت باشند. رنگ و زبان باید محدود و سازگار باشد و داده مرتبط در زمان تصمیم نشان داده شود.
- اقدام: خطاهای ورودی از alertهای modal به پیام درون‌صفحه‌ای تبدیل شدند. هشدارهای بالینی جدید بدون بررسی موردی اضافه نمی‌شوند تا alert fatigue ایجاد نشود.
- منبع: https://pubmed.ncbi.nlm.nih.gov/23490305/

### Evidence-based usability design principles for medication alerting systems
- یافته‌های کلیدی: هشدار باید در زمان مناسب، مختصر، قابل فهم، شفاف و دارای اطلاعات زمینه‌ای باشد؛ فقط موارد بسیار شدید باید workflow را قطع کنند.
- اقدام: ثبت نیاز به شدت‌بندی هشدارها و توضیح علت/اقدام؛ این بازطراحی برای هشدارهای موجود به‌صورت موردی در مرحله بعد انجام می‌شود.
- منبع: https://pmc.ncbi.nlm.nih.gov/articles/PMC6057098/

## ۳. User-centered design در CDSS

### Bayor et al., JMIR 2025
- عنوان: *Designing Clinical Decision Support Systems (CDSS)—A User-Centered Lens of the Design Characteristics, Challenges, and Implications: Systematic Review*.
- روش/نتیجه: ۴۰ مطالعه از ۱۹۰۵ رکورد وارد مرور شدند؛ چهار دسته چالش اصلی شامل UX/usability، اعتبار و قابلیت اطمینان، کیفیت داده و پیچیدگی طراحی/یکپارچه‌سازی بود. ارزیابی‌های کاربردپذیری شامل think-aloud و پرسش‌نامه نیز گزارش شدند.
- اقدام: چک‌لیست وظیفه‌محور، مستندسازی محدودیت‌ها و طراحی مرحله‌ای. آزمون با کاربران واقعی هنوز باید اجرا شود.
- منبع: https://www.jmir.org/2025/1/e63733/

## ۴. اعتبارسنجی و مقررات نرم‌افزار سلامت

### FDA — Clinical Decision Support Software Guidance (January 2026)
- کاربرد: تفکیک عملکردهای CDS غیر‌دستگاهی از عملکردهایی که ممکن است در تعریف medical device قرار گیرند؛ تعیین وضعیت تابع intended use و نوع توصیه/خروجی است.
- تصمیم: این پروژه نباید ادعای certification یا regulatory clearance کند. در صورت عرضه تجاری/سازمانی، بررسی مقرراتی مستقل لازم است.
- منبع: https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software

### FDA — General Principles of Software Validation
- اصول مرتبط: verification، validation، traceability، configuration management و risk-based lifecycle activities.
- اقدام: افزودن CI، آزمون داده، چک‌لیست دستی و ثبت ریسک‌ها؛ هنوز validation کامل محصول انجام نشده است.
- منبع: https://www.fda.gov/media/73141/download

### NHS England — DCB0129 / DCB0160
- اصول مرتبط: مدیریت ریسک بالینی برای سازنده و سازمان مستقرکننده.
- تصمیم: از این استانداردها به‌عنوان الگوی hazard log استفاده شده است؛ این پروژه ادعای انطباق رسمی با آن‌ها ندارد.
- منبع: https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards

## ۵. امنیت وب و حریم خصوصی

### OWASP ASVS 5.0.0 و Input Validation
- اصول مرتبط: اعتبارسنجی syntax و semantic، محدودیت دامنه و طول، استفاده از allowlist، و پرهیز از اعتماد به ورودی کلاینت.
- اقدام: guard برای غلظت و پارامترهای ضروری دوز؛ خروجی محاسبه با `textContent` ساخته می‌شود تا رشته‌های داده‌ای به‌عنوان HTML اجرا نشوند.
- منابع:
  - https://asvs.owasp.org/
  - https://devguide.owasp.org/en/04-design/02-web-app-checklist/05-validate-inputs/

## ۶. Unslop و کیفیت طراحی بصری

- معیار تصمیم: طراحی باید از وظایف واقعی داروساز و اولویت اطلاعات پیروی کند، نه از قالب‌های تزئینی عمومی.
- اقدام: حذف شمارنده و ابزارهای نمایشی غیرضروری، تبدیل خطاهای blocking به پیام متنی درون صفحه، کاهش تزریق HTML رشته‌ای، و حفظ سلسله‌مراتب مبتنی بر ورودی بیمار/انتخاب دارو/نتیجه.
- منبع طراحی عمومی (نه پژوهش بالینی): https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design

## تصمیم باز

جست‌وجو و فیلتر داروها فعلاً پیاده‌سازی نشده است. انتخاب میان native select، جست‌وجوی autocomplete و فیلترهای چندمعیاره باید پس از توضیح trade-off و تأیید کاربر انجام شود؛ مقاله مرور خطاهای CPOE، dropdown selection errors را به‌عنوان یکی از ریسک‌ها گزارش کرده است.
