# مدل داده داروها

منبع اصلی: `assets/js/data/*.mjs`؛ فایل `drug-data.mjs` دسته‌ها را در `SAPHIRA_DRUGS_DB` تجمیع می‌کند.

## ساختار سطح بالا
- `weightBased`: object دسته‌ها به آرایه داروها، شامل دسته `injectable`.
- `ageBased`: آرایه داروهای دارای رژیم سن‌محور.

## Drug
- `id`: شناسه پایدار در فهرست مربوط.
- `name`: نام دارو؛ ممکن است نام لاتین و فارسی را با هم داشته باشد.
- `notes`: ملاحظات و هشدارهای متنی.
- `strengths`: فرآورده‌ها/غلظت‌ها.
- `indications`: رژیم‌ها و indicationها.
- `requiresAgeInput`: نیاز به سن در حالت وزن‌محور.
- `doseMode`: الگوی خاص مانند `perDose` یا `ageInWeight`.

## Strength
- `id`: شناسه فرآورده.
- `label`: نام/غلظت دقیق.
- `mgPerMl`: مقدار ماده مبنای محاسبه در هر mL.
- `route`: مسیر مصرف.
- `components`: اجزای فرآورده ترکیبی با نام، غلظت و واحد.

## Indication
- `mgPerKgPerDay` و `dosesPerDay`: رژیم روزانه وزن‌محور.
- `doseMin`، `doseMax`، `frequencyHours`: مسیر `perDose`.
- `maxDoseMg`: سقف هر نوبت.
- `maxDailyMg` و `maxDailyMgPerKg`: سقف روزانه.
- `minAgeYears`، `maxAgeYears`، `ageUpperExclusive`: محدوده سنی.
- `maxWeightKg`: سقف وزن.
- `allowedStrengthIds`: فرآورده‌های مجاز برای رژیم.
- `ageBands`: رژیم‌های مبتنی بر بازه سنی.
- `unit` و `volumeMlPerKgPerDay`: رژیم حجمی.
- `isComplexAZI`: مسیر ویژه رژیم چندروزه آزیترومایسین.

## Evidence/provenance — شکاف فعلی
در نسخه فعلی، منبع و تاریخ بسیاری از indicationها فقط به‌صورت متن کلی یا اصلاً ثبت نشده‌اند؛ ساختار قابل‌ماشین‌خوان برای تمام رژیم‌ها موجود نیست. هیچ source metadata حدسی به دیتابیس اضافه نشده است.

الگوی پیشنهادی برای هر indication:
```js
evidence: {
  sourceTitle: "Exact guideline/label title",
  sourceUrl: "https://...",
  sourceVersionOrDate: "edition/date/label revision",
  accessDate: "YYYY-MM-DD",
  reviewedAt: "YYYY-MM-DD",
  reviewer: "name or role",
  population: "age/weight/clinical subgroup",
  doseBasis: "mg/kg/day | mg/kg/dose | fixed | mL/kg/day",
  route: "PO | IV | IM | ...",
  notes: "How source text maps to this record"
}
```
این schema نمونه است؛ تا زمان تکمیل و بازبینی بالینی، نباید برای داده‌های فعلی مقدار ساختگی درج شود.

## قرارداد ایمنی
- واحدها صریح و غیرقابل‌جایگزینی‌اند.
- mgPerMl باید finite و بزرگ‌تر از صفر باشد.
- allowedStrengthIds فقط باید به strength همان دارو ارجاع دهد.
- مرز سنی باید بسته/باز بودن را روشن کند.
- contraindicated نباید دوز قابل محاسبه تولید کند.
- داده ناقص باید fail-closed باشد.
- برای تغییر دوز، منبع دقیق، نسخه، جمعیت، route، سقف‌ها و تأیید reviewer لازم است.
- ساختار legacy پیش از normalization به golden test برای هر dosing mode نیاز دارد.
