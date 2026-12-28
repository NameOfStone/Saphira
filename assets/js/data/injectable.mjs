// داده دسته injectable؛ مقادیر بالینی را بدون بازبینی منبع تغییر ندهید.
export const injectable = [
                    {
                        id: "ciprofloxacin_iv",
                        name: "Ciprofloxacin تزریقی (سیپروفلوکساسین)",
                        doseMode: "perDose",
                        notes: `⚠️ فلوروکینولون؛ در کودکان فقط برای اندیکاسیون‌های مشخص و با نظر متخصص عفونی/پزشک مسئول استفاده شود.

⚠️ هشدارها: تاندینوپاتی، نوروپاتی محیطی، عوارض CNS، تشدید میاستنی گراویس، طولانی‌شدن QT و اختلال قند خون. در نارسایی کلیه تنظیم دوز لازم است.

💉 فقط انفوزیون وریدی؛ تزریق بولوس ممنوع است. غلظت ۲ میلی‌گرم در میلی‌لیتر مربوط به محلول انفوزیون آماده است.

⛔ مصرف همزمان با تیزانیدین ممنوع است. تداخل با تئوفیلین و وارفارین و فاصله با کاتیون‌های چندظرفیتی بررسی شود.`,
                        strengths: [
                            { id: "cipro_iv", label: "انفوزیون وریدی: 2 mg / mL", mgPerMl: 2, route: "IV" }
                        ],
                        indications: [
                            { id: "cipro_uti_iv", name: "UTI پیچیده / پیلونفریت — انفوزیون وریدی، هر ۸ ساعت", route: "IV", doseMin: 6, doseMax: 10, maxDoseMg: 400, frequencyHours: 8, duration: "۱۰ تا ۲۱ روز", minAgeYears: 1, maxAgeYears: 17 },
                            { id: "cipro_plague_iv_q8", name: "طاعون — درمان وریدی، هر ۸ ساعت", route: "IV", doseMin: 10, doseMax: 10, maxDoseMg: 400, frequencyHours: 8, duration: "۱۰ تا ۱۴ روز", minAgeYears: 1/12, maxAgeYears: 17 },
                            { id: "cipro_plague_iv_q12", name: "طاعون — درمان وریدی، هر ۱۲ ساعت", route: "IV", doseMin: 10, doseMax: 10, maxDoseMg: 400, frequencyHours: 12, duration: "۱۰ تا ۱۴ روز", minAgeYears: 1/12, maxAgeYears: 17 },
                            { id: "cipro_sepsis_iv", name: "سپسیس با اندیکاسیون مشخص — دوز اولیه وریدی", route: "IV", doseMin: 10, doseMax: 10, maxDoseMg: 400, frequencyHours: 0, duration: "تک‌دوز اولیه", minAgeYears: 1, maxAgeYears: 17, note: "دوز اولیه پروتکل اورژانس است و جایگزین رژیم ادامه درمان یا تصمیم متخصص نیست." }
                        ]
                    },
                    {
                        id: "ceftriaxone_inj",
                        name: "Ceftriaxone تزریقی (سفتریاکسون)",
                        doseMode: "perDose",
                        notes: `💉 آنتی‌بیوتیک سفالوسپورینی نسل سوم برای عفونت‌های باکتریایی شدید و اندیکاسیون‌های مشخص.

⚠️ در نوزادان به‌ویژه نوزاد مبتلا به زردی یا دریافت‌کننده کلسیم وریدی محدودیت مهم دارد؛ این الگوریتم از یک‌ماهگی به بالا است. حساسیت شدید به بتالاکتام‌ها بررسی شود.

💉 غلظت انتخابی ۱۰۰ میلی‌گرم در میلی‌لیتر، غلظت نهایی نمونه برای مصرف وریدی پس از بازسازی است؛ حجم حلال و روش آماده‌سازی باید دقیقاً از بروشور همان ویال پیروی کند. محلول بازسازی‌شده با لیدوکائین هرگز وریدی تزریق نشود.`,
                        strengths: [
                            { id: "ceftriaxone_iv_100", label: "محلول بازسازی‌شده وریدی: 100 mg / mL", mgPerMl: 100, route: "IV" }
                        ],
                        indications: [
                            { id: "ceftriaxone_severe", name: "عفونت باکتریایی شدید — وریدی، هر ۲۴ ساعت", route: "IV", doseMin: 50, doseMax: 100, maxDoseMg: 4000, frequencyHours: 24, duration: "بر اساس کانون عفونت", minAgeYears: 1/12, maxAgeYears: 17, note: "دوز دقیق به کانون عفونت و شدت بیماری وابسته است؛ در مننژیت رژیم اختصاصی انتخاب شود." },
                            { id: "ceftriaxone_meningitis", name: "مننژیت باکتریایی — وریدی، هر ۲۴ ساعت", route: "IV", doseMin: 100, doseMax: 100, maxDoseMg: 4000, frequencyHours: 24, duration: "طبق پروتکل مننژیت", minAgeYears: 1/12, maxAgeYears: 17 }
                        ]
                    },
                    {
                        id: "cefotaxime_inj",
                        name: "Cefotaxime تزریقی (سفوتاکسیم)",
                        doseMode: "perDose",
                        notes: `💉 سفالوسپورین نسل سوم برای عفونت‌های شدید؛ رژیم به محل عفونت و شدت آن وابسته است.

⚠️ این محاسبه برای کودکان یک‌ماه به بالا است؛ دوز نوزادان به سن پس از تولد و سن بارداری وابسته است و باید جداگانه تعیین شود.

💉 غلظت ۱۰۰ میلی‌گرم در میلی‌لیتر فقط نمونه غلظت نهایی پس از بازسازی است؛ حجم نهایی و پایداری محلول را از بروشور ویال بررسی کنید.`,
                        strengths: [
                            { id: "cefotaxime_iv_100", label: "محلول بازسازی‌شده وریدی: 100 mg / mL", mgPerMl: 100, route: "IV" }
                        ],
                        indications: [
                            { id: "cefotaxime_severe", name: "عفونت شدید — وریدی، هر ۶ ساعت", route: "IV", doseMin: 50, doseMax: 50, maxDoseMg: 2000, frequencyHours: 6, duration: "بر اساس کانون عفونت", minAgeYears: 1/12, maxAgeYears: 17, note: "دوز ۵۰ میلی‌گرم به‌ازای کیلوگرم در هر نوبت؛ در اختلال کلیه تنظیم لازم است." }
                        ]
                    },
                    {
                        id: "ampicillin_inj",
                        name: "Ampicillin تزریقی (آمپی‌سیلین)",
                        doseMode: "perDose",
                        notes: `💉 پنی‌سیلین وسیع‌الطیف برای اندیکاسیون‌های باکتریایی مشخص و درمان بیمارستانی.

⚠️ حساسیت شدید به پنی‌سیلین‌ها بررسی شود. دوز نوزادان به سن پس از تولد و سن بارداری وابسته است؛ این مدخل برای یک‌ماه به بالا تنظیم شده است.

💉 غلظت ۱۰۰ میلی‌گرم در میلی‌لیتر یک غلظت نمونه پس از بازسازی است؛ غلظت نهایی واقعی، حلال و پایداری را از بروشور همان فرآورده تأیید کنید.`,
                        strengths: [
                            { id: "ampicillin_iv_100", label: "محلول بازسازی‌شده وریدی: 100 mg / mL", mgPerMl: 100, route: "IV" }
                        ],
                        indications: [
                            { id: "ampicillin_severe", name: "عفونت باکتریایی شدید — وریدی، هر ۶ ساعت", route: "IV", doseMin: 50, doseMax: 50, maxDoseMg: 2000, frequencyHours: 6, duration: "بر اساس کانون عفونت", minAgeYears: 1/12, maxAgeYears: 17 }
                        ]
                    },
                    {
                        id: "gentamicin_inj",
                        name: "Gentamicin تزریقی (جنتامایسین)",
                        doseMode: "perDose",
                        notes: `💉 آمینوگلیکوزید؛ در پروتکل‌های منتخب عفونت شدید و سپسیس استفاده می‌شود.

⚠️ خطر نفروتوکسیسیته و اتوتوکسیسیته؛ عملکرد کلیه، برون‌ده ادراری و سطح سرمی دارو باید پایش شود. در نوزادان و بیماران با اختلال کلیه از این رژیم استفاده نشود و دوز/فاصله بر اساس پروتکل اختصاصی تعیین شود.

💉 غلظت‌های ۴۰ و ۱۰ میلی‌گرم در میلی‌لیتر در فرآورده‌های تزریقی دیده می‌شوند؛ پیش از محاسبه غلظت آمپول را کنترل کنید.`,
                        strengths: [
                            { id: "gent_40", label: "محلول تزریقی: 40 mg / mL", mgPerMl: 40, route: "IV" },
                            { id: "gent_10", label: "محلول تزریقی: 10 mg / mL", mgPerMl: 10, route: "IV" }
                        ],
                        indications: [
                            { id: "gent_sepsis", name: "سپسیس منتخب — وریدی، هر ۲۴ ساعت", route: "IV", doseMin: 7, doseMax: 7, maxDoseMg: 560, frequencyHours: 24, duration: "طبق پروتکل و پایش سطح", minAgeYears: 1/12, maxAgeYears: 15, note: "دوز تک‌روزانه پروتکل منتخب؛ پایش سطح دارو و عملکرد کلیه الزامی است." }
                        ]
                    },
                    {
                        id: "amikacin_inj",
                        name: "Amikacin تزریقی (آمیکاسین)",
                        doseMode: "perDose",
                        notes: `💉 آمینوگلیکوزید برای عفونت‌های شدید ناشی از ارگانیسم‌های حساس و با نظر متخصص.

⚠️ نفروتوکسیسیته و اتوتوکسیسیته؛ پایش عملکرد کلیه و سطح سرمی ضروری است. فاصله دوز در اختلال کلیه تغییر می‌کند و رژیم نوزادان متفاوت است.

💉 غلظت فرآورده‌ها متفاوت است؛ غلظت ۱۲۵ میلی‌گرم در میلی‌لیتر در این مدخل بر اساس آمپول ۲۵۰ میلی‌گرم در ۲ میلی‌لیتر تعریف شده است.`,
                        strengths: [
                            { id: "amikacin_125", label: "آمپول: 250 mg / 2 mL", mgPerMl: 125, route: "IV" }
                        ],
                        indications: [
                            { id: "amikacin_severe", name: "عفونت شدید منتخب — وریدی، هر ۲۴ ساعت", route: "IV", doseMin: 15, doseMax: 15, frequencyHours: 24, duration: "طبق کشت، پاسخ و پایش سطح", minAgeYears: 1/12, maxAgeYears: 17, note: "رژیم ۱۵ میلی‌گرم به‌ازای کیلوگرم روزانه؛ دوز نهایی و فاصله با توجه به عملکرد کلیه و سطح دارو تعیین شود." }
                        ]
                    },
                    {
                        id: "metronidazole_iv",
                        name: "Metronidazole تزریقی (مترونیدازول)",
                        doseMode: "perDose",
                        notes: `💉 نیتروایمیدازول برای عفونت‌های بی‌هوازی و عفونت‌های داخل شکمی منتخب.

⚠️ دوز به کانون عفونت، سن و عملکرد کبد وابسته است؛ نوروپاتی در مصرف طولانی یا دوز تجمعی بالا مطرح است.

💉 محلول آماده انفوزیون رایج: ۵۰۰ میلی‌گرم در ۱۰۰ میلی‌لیتر، معادل ۵ میلی‌گرم در میلی‌لیتر.`,
                        strengths: [
                            { id: "metro_iv_5", label: "محلول انفوزیون: 500 mg / 100 mL", mgPerMl: 5, route: "IV" }
                        ],
                        indications: [
                            { id: "metro_iv_anaerobic", name: "عفونت بی‌هوازی / داخل شکمی — وریدی، هر ۸ ساعت", route: "IV", doseMin: 10, doseMax: 10, maxDoseMg: 500, frequencyHours: 8, duration: "بر اساس کانون عفونت", minAgeYears: 1/12, maxAgeYears: 17 }
                        ]
                    },
                    {
                        id: "ondansetron_iv",
                        name: "Ondansetron تزریقی (اوندانسترون)",
                        doseMode: "perDose",
                        notes: `💉 آنتاگونیست گیرنده 5-HT3 برای تهوع و استفراغ در شرایط و اندیکاسیون‌های مشخص.

⚠️ طولانی‌شدن QT، اختلالات الکترولیتی و مصرف همزمان داروهای طولانی‌کننده QT بررسی شود. دوزهای تکراری روتین برای گاستروانتریت بدون اندیکاسیون مشخص توصیه نمی‌شوند.

💉 غلظت رایج محلول تزریقی: ۲ میلی‌گرم در میلی‌لیتر.`,
                        strengths: [
                            { id: "ond_iv_2", label: "محلول تزریقی: 2 mg / mL", mgPerMl: 2, route: "IV" }
                        ],
                        indications: [
                            { id: "ond_iv_postop", name: "تهوع و استفراغ پس از عمل — وریدی، تک‌دوز", route: "IV", doseMin: 0.1, doseMax: 0.1, maxDoseMg: 4, frequencyHours: 0, duration: "تک‌دوز", minAgeYears: 1/12, maxAgeYears: 12, note: "برای کودکان ۱ ماه تا ۱۲ سال؛ ۰٫۱ میلی‌گرم به‌ازای کیلوگرم، حداکثر ۴ میلی‌گرم؛ تزریق آهسته طی ۲ تا ۵ دقیقه." },
                            { id: "ond_iv_chemo", name: "تهوع ناشی از شیمی‌درمانی — وریدی، تک‌دوز", route: "IV", doseMin: 0.15, doseMax: 0.15, maxDoseMg: 8, frequencyHours: 0, duration: "تک‌دوز پیش از شیمی‌درمانی", minAgeYears: 0.5, maxAgeYears: 17, note: "از ۶ ماهگی؛ ۰٫۱۵ میلی‌گرم به‌ازای کیلوگرم، حداکثر ۸ میلی‌گرم؛ تکرار فقط طبق پروتکل شیمی‌درمانی." }
                        ]
                    },
                    {
                        id: "epinephrine_im",
                        name: "Epinephrine تزریقی (اپی‌نفرین)",
                        doseMode: "perDose",
                        notes: `🚨 داروی خط اول آنافیلاکسی؛ تأخیر در تزریق عضلانی می‌تواند خطرناک باشد.

💉 فقط برای آنافیلاکسی: محلول ۱ میلی‌گرم در میلی‌لیتر، تزریق عضلانی در بخش خارجی ران. دوز ۰٫۰۱ میلی‌گرم به‌ازای کیلوگرم، حداکثر ۰٫۵ میلی‌گرم در هر نوبت؛ در صورت تداوم علائم طبق پروتکل هر ۵ دقیقه تکرار و بیمار فوراً ارزیابی اورژانسی شود.

⛔ این محاسبه برای تزریق وریدی اپی‌نفرین نیست. غلظت ۰٫۱ میلی‌گرم در میلی‌لیتر و پروتکل‌های احیا کاملاً جدا هستند.`,
                        strengths: [
                            { id: "epi_1", label: "محلول عضلانی آنافیلاکسی: 1 mg / mL", mgPerMl: 1, route: "IM" }
                        ],
                        indications: [
                            { id: "epi_anaphylaxis", name: "آنافیلاکسی — تزریق عضلانی، در صورت نیاز هر ۵ دقیقه تکرار", route: "IM", doseMin: 0.01, doseMax: 0.01, maxDoseMg: 0.5, frequencyHours: 0, frequencyLabel: "در صورت نیاز، هر ۵ دقیقه با ارزیابی مجدد", duration: "تکرار بر اساس پاسخ و پروتکل اورژانس", note: "تزریق در قسمت خارجی ران؛ دوز حداکثر ۰٫۵ میلی‌گرم در هر نوبت." }
                        ]
                    },
                    {
                        id: "dexamethasone_inj",
                        name: "Dexamethasone تزریقی (دگزامتازون)",
                        doseMode: "perDose",
                        notes: `💉 کورتیکواستروئید سیستمیک؛ در برخی موارد کروپ یا تشدید آسم با اندیکاسیون مشخص استفاده می‌شود.

⚠️ کورتیکواستروئید درمان خط اول آنافیلاکسی نیست و نباید تزریق اپی‌نفرین را به تأخیر بیندازد.

💉 غلظت ۴ میلی‌گرم در میلی‌لیتر در برخی فرآورده‌های تزریقی موجود است؛ غلظت آمپول پیش از محاسبه بررسی شود.`,
                        strengths: [
                            { id: "dex_4", label: "محلول تزریقی: 4 mg / mL", mgPerMl: 4, route: "IV/IM" }
                        ],
                        indications: [
                            { id: "dex_croup", name: "کروپ متوسط تا شدید / اندیکاسیون منتخب — تزریق وریدی یا عضلانی، تک‌دوز", route: "IV/IM", doseMin: 0.6, doseMax: 0.6, maxDoseMg: 16, frequencyHours: 0, duration: "تک‌دوز", note: "دوز ۰٫۶ میلی‌گرم به‌ازای کیلوگرم؛ حداکثر ۱۶ میلی‌گرم. در کروپ، مسیر خوراکی در صورت امکان ترجیح دارد." }
                        ]
                    }
,
                    {
                        id: "vancomycin_iv",
                        name: "Vancomycin تزریقی (وانکومایسین)",
                        doseMode: "perDose",
                        notes: `💉 گلیکوپپتید برای عفونت‌های شدید ناشی از باکتری‌های گرم‌مثبت حساس، از جمله MRSA.

⚠️ دوز اولیه به عملکرد کلیه، سن و وضعیت بیمار وابسته است. پایش سطح سرمی/ AUC و کراتینین ضروری است؛ در نارسایی کلیه یا بیمار بدحال، از رژیم اختصاصی و نظر متخصص استفاده شود.

💉 غلظت ۵۰ میلی‌گرم در میلی‌لیتر، غلظت نمونه پس از بازسازی ویال ۵۰۰ میلی‌گرمی با ۱۰ میلی‌لیتر حلال است. حجم محاسبه‌شده، حجم محلول بازسازی‌شده پیش از رقیق‌سازی نهایی انفوزیون است.`,
                        strengths: [
                            { id: "vanc_50", label: "محلول بازسازی‌شده: 50 mg / mL", mgPerMl: 50, route: "IV" }
                        ],
                        indications: [
                            { id: "vanc_child", name: "عفونت شدید گرم‌مثبت منتخب — انفوزیون وریدی، هر ۶ ساعت", route: "IV", doseMin: 15, doseMax: 15, maxDoseMg: 750, frequencyHours: 6, duration: "طبق کشت و پایش سطح", minAgeYears: 0.25, maxAgeYears: 17, note: "رژیم آغازین برای کودک بالای ۹۰ روز با عملکرد کلیه طبیعی؛ سطح دارو و عملکرد کلیه پیش از ادامه درمان پایش شود." }
                        ]
                    },
                    {
                        id: "meropenem_iv",
                        name: "Meropenem تزریقی (مروپنم)",
                        doseMode: "perDose",
                        notes: `💉 کارباپنم وسیع‌الطیف برای عفونت‌های شدید و بیمارستانی با اندیکاسیون مشخص؛ مصرف باید بر اساس کشت و پروتکل ضد میکروبی باشد.

⚠️ این مدخل برای سن ۳ ماه تا ۱۱ سال و وزن حداکثر ۵۰ کیلوگرم است. در نارسایی کلیه تنظیم دوز لازم است؛ در وزن بالاتر یا سن خارج از محدوده، رژیم متناسب با بیمار بررسی شود.

💉 غلظت ۵۰ میلی‌گرم در میلی‌لیتر، نمونه محلول بازسازی‌شده ۱ گرم در ۲۰ میلی‌لیتر است. انفوزیون معمولاً طی ۱۵ تا ۳۰ دقیقه انجام می‌شود؛ در دوزهای بالاتر، بولوس بدون بررسی دستورالعمل مجاز نیست.`,
                        strengths: [
                            { id: "mero_50", label: "محلول بازسازی‌شده: 50 mg / mL", mgPerMl: 50, route: "IV" }
                        ],
                        indications: [
                            { id: "mero_intraabdominal", name: "عفونت پیچیده داخل شکمی — وریدی، هر ۸ ساعت", route: "IV", doseMin: 20, doseMax: 20, maxDoseMg: 1000, frequencyHours: 8, duration: "طبق کانون عفونت و پاسخ", minAgeYears: 0.25, maxAgeYears: 12, ageUpperExclusive: true, maxWeightKg: 50 },
                            { id: "mero_meningitis", name: "مننژیت باکتریایی — وریدی، هر ۸ ساعت", route: "IV", doseMin: 40, doseMax: 40, maxDoseMg: 2000, frequencyHours: 8, duration: "طبق پروتکل مننژیت", minAgeYears: 0.25, maxAgeYears: 12, ageUpperExclusive: true, maxWeightKg: 50 }
                        ]
                    },
{"id":"acetaminophen_iv","name":"Acetaminophen تزریقی (استامینوفن وریدی)","doseMode":"perDose","notes":"💉 فقط وقتی مسیر خوراکی یا رکتال واقعاً ممکن نیست؛ در اولین فرصت به مسیر خوراکی تبدیل شود.\n⚠️ دوز تجمعی از همه مسیرها و فرآورده‌های ترکیبی حساب شود؛ در بیماری کبدی، سوءتغذیه و کم‌آبی احتیاط شود.\n💉 محلول آماده ۱۰ mg/mL؛ انفوزیون طی ۱۵ دقیقه.","strengths":[{"id":"acet_iv_10","label":"محلول آماده انفوزیون: 10 mg / mL","mgPerMl":10,"route":"IV"}],"indications":[{"id":"acet_iv_pain_fever","name":"درد یا تب؛ فقط در صورت عدم امکان مسیر خوراکی — انفوزیون وریدی، هر ۶ ساعت","route":"IV","doseMin":15,"doseMax":15,"maxDoseMg":1000,"maxDailyMgPerKg":60,"maxDailyMg":4000,"frequencyHours":6,"duration":"بازبینی روزانه و تبدیل به مسیر خوراکی","minAgeYears":0.08333333333333333,"maxAgeYears":17,"note":"حداکثر روزانه ۶۰ mg/kg یا ۴ گرم، هرکدام کمتر است. در صورت دریافت استامینوفن از هر مسیر دیگر، مجموع دوز روزانه باید محاسبه شود."}]},
{"id":"ketorolac_inj","name":"Ketorolac تزریقی (کتورولاک)","doseMode":"perDose","notes":"💉 NSAID برای درد حاد منتخب؛ کمترین دوز مؤثر و کوتاه‌ترین مدت.\n⚠️ در کم‌آبی، اختلال کلیه، خونریزی/زخم گوارشی، اختلال پلاکتی، حساسیت به NSAID یا مصرف همزمان NSAID دیگر استفاده نشود.\n💉 آمپول ۱۰ یا ۳۰ mg/mL؛ حداکثر مدت این رژیم ۴۸ ساعت.","strengths":[{"id":"ket_10","label":"آمپول: 10 mg / mL","mgPerMl":10,"route":"IV/IM"},{"id":"ket_30","label":"آمپول: 30 mg / mL","mgPerMl":30,"route":"IV/IM"}],"indications":[{"id":"ketorolac_pain","name":"درد حاد منتخب — وریدی یا عضلانی، هر ۶ ساعت؛ حداکثر ۴۸ ساعت","route":"IV/IM","doseMin":0.2,"doseMax":0.3,"maxDoseMg":10,"maxDailyMgPerKg":1.2,"frequencyHours":6,"duration":"حداکثر ۴۸ ساعت","minAgeYears":0.08333333333333333,"maxAgeYears":17,"note":"۰٫۲ تا ۰٫۳ mg/kg/dose؛ حداکثر ۱۰ میلی‌گرم در هر نوبت. پروتکل محلی اولویت دارد."}]},
{"id":"ibuprofen_iv","name":"Ibuprofen تزریقی (ایبوپروفن وریدی)","doseMode":"perDose","notes":"💉 NSAID برای درد و تب وقتی مسیر خوراکی مناسب نیست؛ در اولین فرصت به درمان خوراکی تبدیل شود.\n⚠️ در کم‌آبی، کاهش پرفیوژن یا نارسایی کلیه، خونریزی گوارشی، اختلال انعقادی، حساسیت یا آسم تشدیدشونده با NSAID و مصرف NSAID دیگر استفاده نشود.\n💉 این مدخل فقط محلول آماده ۴ mg/mL را پوشش می‌دهد؛ انفوزیون حداقل طی ۱۰ دقیقه.","strengths":[{"id":"ibu_iv_4","label":"محلول آماده انفوزیون: 4 mg / mL","mgPerMl":4,"route":"IV"}],"indications":[{"id":"ibuprofen_iv_pain","name":"درد یا تب — انفوزیون وریدی، هر ۶ ساعت در صورت نیاز","route":"IV","doseMin":10,"doseMax":10,"maxDoseMg":400,"maxDailyMgPerKg":40,"maxDailyMg":2400,"frequencyHours":6,"duration":"کوتاه‌مدت؛ بازبینی روزانه","minAgeYears":0.5,"maxAgeYears":17,"note":"برای سن ۶ ماه تا کمتر از ۱۲ سال: ۱۰ mg/kg/dose، حداکثر ۴۰۰ mg؛ سقف روزانه ۴۰ mg/kg یا ۲۴۰۰ mg، هرکدام کمتر است. سن ۳ تا کمتر از ۶ ماه نیازمند رژیم تک‌دوز اختصاصی است و در این مدخل محاسبه نمی‌شود."}]},
{"id":"metamizole_inj","name":"Metamizole تزریقی (متامیزول)","doseMode":"perDose","notes":"💉 ضد درد و تب؛ جایگاه و مجوز مصرف آن بین کشورها متفاوت است.\n⚠️ افت فشار خون، حساسیت شدید و آگرانولوسیتوز مطرح است. تزریق وریدی بسیار آهسته و با پایش فشار خون؛ زیر ۳ ماه یا وزن کمتر از ۵ کیلوگرم استفاده نشود؛ زیر یک سال فقط عضلانی.\n💉 آمپول غلیظ ۵۰۰ mg/mL؛ حجم محاسبه‌شده پیش از رقیق‌سازی است.","strengths":[{"id":"meta_500_im","label":"آمپول: 500 mg / mL — عضلانی","mgPerMl":500,"route":"IM"},{"id":"meta_500_iv","label":"آمپول: 500 mg / mL — وریدی آهسته","mgPerMl":500,"route":"IV"}],"indications":[{"id":"metamizole_infant","name":"درد یا تب — عضلانی، هر ۸ ساعت","route":"IM","doseMin":10,"doseMax":10,"maxDailyMgPerKg":40,"frequencyHours":8,"duration":"کوتاه‌مدت","minAgeYears":0.25,"maxAgeYears":1,"ageUpperExclusive":true,"note":"۳ تا کمتر از ۱۲ ماه؛ فقط عضلانی؛ حداکثر ۴۰ mg/kg/day."},{"id":"metamizole_child","name":"درد یا تب — وریدی آهسته، هر ۸ ساعت","route":"IV","doseMin":10,"doseMax":15,"maxDailyMgPerKg":60,"frequencyHours":8,"duration":"کوتاه‌مدت","minAgeYears":1,"maxAgeYears":17,"note":"از یک‌سالگی؛ ۱۰ تا ۱۵ mg/kg/dose؛ حداکثر ۶۰ mg/kg/day. تزریق وریدی بسیار آهسته و همراه پایش فشار خون."}]},
{"id":"hydrocortisone_inj","name":"Hydrocortisone تزریقی (هیدروکورتیزون)","doseMode":"perDose","notes":"💉 برای بحران آدرنال و شرایط منتخب بیمارستانی؛ نه برای تب یا واکنش آلرژیک خفیف.\n⚠️ پس از دوز اولیه بحران آدرنال، برنامه ادامه درمان و پایش الکترولیت و قند خون لازم است.\n💉 غلظت ۵۰ mg/mL فقط نمونه پس از بازسازی است؛ غلظت واقعی را از بروشور ویال تأیید کنید.","strengths":[{"id":"hydro_50","label":"محلول بازسازی‌شده نمونه: 50 mg / mL","mgPerMl":50,"route":"IV/IM"}],"indications":[{"id":"hydrocortisone_crisis","name":"بحران آدرنال — دوز اولیه وریدی یا عضلانی، تک‌دوز","route":"IV/IM","doseMin":2,"doseMax":2,"maxDoseMg":100,"frequencyHours":0,"frequencyLabel":"دوز اولیه؛ ادامه طبق پروتکل بحران آدرنال","duration":"نیازمند برنامه ادامه درمان و پایش","minAgeYears":0.0833,"maxAgeYears":17,"note":"۲ mg/kg، حداکثر ۱۰۰ mg؛ نوزادان و نارس‌ها ممکن است رژیم متفاوت نیاز داشته باشند."}]},
{"id":"magnesium_sulfate_iv","name":"Magnesium sulfate تزریقی (منیزیم سولفات)","doseMode":"perDose","notes":"💉 داروی کمکی در آسم حاد شدید مقاوم به درمان اولیه؛ با نظر پزشک ارشد و پایش.\n⚠️ افت فشار خون، برادی‌کاردی و ضعف عضلانی؛ عملکرد کلیه و وضعیت همودینامیک بررسی شود. تزریق سریع ممنوع.\n💉 محلول ۵۰٪ برابر ۵۰۰ mg/mL؛ حجم محاسبه‌شده حجم کنسانتره قبل از رقیق‌سازی است و دستور رقیق‌سازی محسوب نمی‌شود.","strengths":[{"id":"mgso4_500","label":"محلول غلیظ 50%: 500 mg / mL","mgPerMl":500,"route":"IV"}],"indications":[{"id":"magnesium_asthma","name":"آسم حاد شدید مقاوم — انفوزیون وریدی، تک‌دوز","route":"IV","doseMin":50,"doseMax":50,"maxDoseMg":2000,"frequencyHours":0,"frequencyLabel":"تک‌دوز؛ انفوزیون طی حدود ۲۰ دقیقه","duration":"تک‌دوز با پایش همودینامیک","minAgeYears":0.08333333333333333,"maxAgeYears":17,"note":"۵۰ mg/kg، حداکثر ۲ گرم؛ فقط پس از پاسخ ناکافی به درمان اولیه و با پایش فشار خون و تنفس."}]},
{"id":"morphine_iv","name":"Morphine تزریقی (مورفین)","doseMode":"perDose","notes":"💉 اپیوئید برای درد شدید منتخب؛ تیتر دوز بر اساس پاسخ بالینی.\n⚠️ خطر دپرسیون تنفسی، افت فشار و کاهش هوشیاری؛ پایش تنفس، اشباع اکسیژن، آرام‌بخشی و فشار خون ضروری است. آنتاگونیست اپیوئید و امکانات احیا باید در دسترس باشد.\n💉 غلظت ۱ mg/mL نمونه محلول رقیق‌شده برای تجویز است؛ آمپول غلیظ مستقیماً با آن یکسان نیست.","strengths":[{"id":"morphine_1","label":"محلول رقیق‌شده نمونه: 1 mg / mL","mgPerMl":1,"route":"IV"}],"indications":[{"id":"morphine_severe_pain","name":"درد شدید — وریدی آهسته، دوز اولیه","route":"IV","doseMin":0.05,"doseMax":0.05,"maxDoseMg":5,"frequencyHours":0,"frequencyLabel":"دوز اولیه؛ تکرار فقط با تیتر و پایش بالینی","duration":"تک‌دوز اولیه","minAgeYears":0.0833,"maxAgeYears":17,"note":"دوز اولیه نمونه ۰٫۰۵ mg/kg؛ تکرار و تیتر فقط توسط تیم درمان و با پایش تنفسی."}]}                ];
