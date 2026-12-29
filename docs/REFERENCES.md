# منابع و شواهد فنی/بالینی

تاریخ مرور لینک‌ها: ۲۰۲۶-۱۲-۲۸. این فهرست، منابعی را که برای طراحی نرم‌افزار و مدیریت ریسک استفاده شده‌اند، از منابع دوزدهی اختصاصی هر دارو جدا می‌کند. وجود یک مقاله در این فهرست به معنی تأیید تمام رژیم‌های موجود در دیتابیس سافیرا نیست.

## ۱. خطاهای دارویی اطفال و تصمیم‌یار دوز

1. **Factors contributing to medication errors made when using computerized order entry in pediatrics: a systematic review.** مرور نظام‌مند عوامل خطا در CPOE اطفال؛ از جمله انتخاب از dropdown، نیاز به وزن، ارائه محاسبه و اطلاعات زمینه‌ای در نقطه تصمیم.  
   https://pmc.ncbi.nlm.nih.gov/articles/PMC7646858/
2. **Use of Computerized Physician Order Entry with Clinical Decision Support to Prevent Dose Errors in Pediatric Medication Orders: A Systematic Review.** Pediatric Drugs, 2024؛ ۱۷ مطالعه؛ dose-range، calculator و frequency checks از مداخلات رایج بودند و بخشی از مطالعات کاهش خطا گزارش کردند.  
   https://pubmed.ncbi.nlm.nih.gov/38243105/  
   https://pmc.ncbi.nlm.nih.gov/articles/PMC10891203/
3. **Impact of a clinical decision support system on paediatric drug dose prescribing: a randomised within-subject simulation trial.** مطالعه شبیه‌سازی تصادفی در ۵۲ متخصص؛ PEDeDose همراه ماشین‌حساب با خطاهای کمتر و زمان کمتر نسبت به محاسبه دستی در سناریوی مطالعه همراه بود. تعمیم نتیجه به همه نرم‌افزارها یا سافیرا مجاز نیست.  
   https://pubmed.ncbi.nlm.nih.gov/36697035/
4. **Evaluation of an Electronic Dosing Calculator to Reduce Pediatric Medication Errors.** مطالعه cohort؛ کاهش خطاهای گزارش‌شده در مرحله ordering پس از معرفی calculator.  
   https://pubmed.ncbi.nlm.nih.gov/30616392/
5. **EMA — Good practice guide on medication error risk minimisation and prevention.** ریسک محاسبات اطفال، تغییر وزن، نوزادان و کنترل خطاهای دارویی.  
   https://www.ema.europa.eu/system/files/documents/regulatory-procedural-guideline/wc500196981_en.pdf

## ۲. هشدار و طراحی workflow بالینی

6. **AHRQ — Clinical Practice Improvement and Redesign: How Change in Workflow Can Be Supported by Clinical Decision Support.** اصول specificity، زمان مناسب، شفافیت، حداقل‌کردن بار ورود داده و پرهیز از هشدار تکراری.  
   https://digital.ahrq.gov/key-topics/clinical-decision-support/clinical-practice-improvement-and-redesign-how-change-workflow-can-be-supported-clinical-decision
7. **Horsky et al. — Design of decision support interventions for medication prescribing.** طراحی مداخلات تصمیم‌یار و هم‌راستایی هشدار با زمینه و workflow.  
   https://pubmed.ncbi.nlm.nih.gov/23490305/
8. **NHS England — DCB0129 Clinical Risk Management for Health IT Manufacture.** چارچوب مدیریت ریسک بالینی برای تولیدکنندگان سامانه سلامت؛ این سند به معنی ادعای انطباق رسمی سافیرا نیست.  
   https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems/

## ۳. دسترس‌پذیری و جست‌وجوی فهرست دارو

9. **W3C WAI-ARIA Authoring Practices — Combobox Pattern.** الگوی رفتاری combobox، popup و تعامل تایپی/انتخابی؛ در این پروژه به‌جای ساخت combobox سفارشی، select بومی حفظ شده تا پیچیدگی صفحه‌کلید و صفحه‌خوان کمتر شود.  
   https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
10. **WCAG 2.2 — W3C Recommendation.** الزامات label/instructions، error identification، keyboard operation و focus visibility.  
    https://www.w3.org/TR/WCAG22/
11. **WCAG 2.2 — Understanding Error Identification (3.3.1).** خطاهای شناسایی‌شده باید در متن توصیف شوند.  
    https://www.w3.org/WAI/WCAG22/Understanding/error-identification
12. **WCAG 2.2 — Understanding Focus Visible (2.4.7).** فوکوس صفحه‌کلید باید قابل مشاهده باشد.  
    https://www.w3.org/WAI/WCAG22/Understanding/focus-visible
13. **W3C Forms Tutorial — Labeling Controls.** label باید به‌صورت صریح/ضمنی به کنترل مرتبط باشد.  
    https://www.w3.org/WAI/tutorials/forms/labels/

## ۴. معماری، عملکرد و ماژول‌بندی

14. **MDN — JavaScript Modules.** مرزبندی scope، import/export و ساختار واحدهای مستقل؛ مرورگرهای مدرن از ES modules پشتیبانی می‌کنند.  
    https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
15. **MDN — JavaScript Performance Optimization.** کمینه‌کردن کد غیرضروری، جداسازی فایل‌های critical/non-critical، اجتناب از long tasks و سنجش قبل از بهینه‌سازی.  
    https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/JavaScript
16. **MDN — Lazy Loading.** code splitting و بارگذاری منابع غیرضروری هنگام نیاز برای کاهش critical rendering path.  
    https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading
17. **MDN — Web Performance Best Practices.** اندازه‌گیری load، responsiveness و resource size؛ استفاده حداقلی از JavaScript.  
    https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/Best_practices

## ۵. امنیت، اعتبارسنجی و خروجی

18. **OWASP ASVS — V5 Validation, Sanitization and Encoding.** اعتبارسنجی نوع، دامنه و طول ورودی و encoding خروجی در context مناسب.  
    https://github.com/OWASP/ASVS/blob/master/4.0/en/0x13-V5-Validation-Sanitization-Encoding.md
19. **OWASP Cross Site Scripting Prevention Cheat Sheet.** استفاده از safe sinks مانند textContent برای نمایش متن و اجتناب از تفسیر داده به‌عنوان markup.  
    https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
20. **OWASP DOM-based XSS Prevention Cheat Sheet.** ساخت DOM با createElement و appendChild به‌جای قرار دادن داده غیرقابل اعتماد در HTML رشته‌ای.  
    https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html

## ۶. مقررات و چرخه عمر نرم‌افزار سلامت

21. **FDA — Clinical Decision Support Software Guidance (January 2026).** طبقه‌بندی تابع intended use، نوع توصیه و قابلیت بازبینی مستقل است؛ این منبع برای نتیجه‌گیری درباره طبقه‌بندی حقوقی سافیرا کافی نیست.  
    https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software
22. **FDA — General Principles of Software Validation.** verification، validation، traceability و مدیریت تغییرات نرم‌افزار.  
    https://www.fda.gov/media/73141/download
23. **NHS DCB0129.** مدیریت خطر بالینی در طراحی/تولید سامانه سلامت.  
    https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards

## تفسیر و محدودیت

- منابع ۱ تا ۵ درباره خطاهای دارویی و تصمیم‌یار اطفال هستند، نه تأیید دوزهای موجود در سافیرا.
- منابع ۶ تا ۱۳ مبنای UX، هشدار، فرم و دسترس‌پذیری‌اند.
- منابع ۱۴ تا ۲۰ برای معماری، عملکرد و امنیت فنی‌اند.
- منابع ۲۱ تا ۲۳ راهنمای مدیریت ریسک/مقررات‌اند؛ سافیرا ادعای certification، clearance یا انطباق رسمی ندارد.
- منابع دوز اختصاصی هر دارو باید جداگانه و در سطح indication ثبت شوند؛ فهرست حاضر جایگزین آن‌ها نیست.


## ۷. منابع اختصاصی پنی‌سیلین V

24. **Royal Children's Hospital Melbourne — Clinical Practice Guideline: Sore throat.** رژیم خوراکی phenoxymethylpenicillin برای فارنژیت استرپتوکوکی در کودکان: ۱۵ mg/kg در هر نوبت، حداکثر ۵۰۰ mg، هر ۱۲ ساعت به‌مدت ۱۰ روز؛ راهنما آخرین بار اکتبر ۲۰۲۴ به‌روزرسانی شده است.  
    https://www.rch.org.au/clinicalguide/guideline_index/Sore_throat/
25. **DailyMed — Penicillin V Potassium for Oral Solution.** اطلاعات فرآورده و غلظت‌های محلول خوراکی ۱۲۵ و ۲۵۰ mg در ۵ mL؛ شرایط بازسازی و نگهداری باید بر اساس برچسب همان فرآورده بررسی شود.  
    https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8c342c78-47fb-4f6b-9451-68b1f752555c

