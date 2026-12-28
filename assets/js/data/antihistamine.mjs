// داده دسته antihistamine؛ مقادیر بالینی را بدون بازبینی منبع تغییر ندهید.
export const antihistamine = [

                    {
                        id: "diphenhydramine",
                        name: "Diphenhydramine (دیفن‌هیدرامین)",
                        requiresAgeInput: true,

                        notes: `✅ گروه دارویی: آنتی‌هیستامین نسل اول.

✅ کاربرد: بعضی واکنش‌های آلرژیک حاد و کهیر.

⛔ زیر ۲ سال مصرف نشود؛ در ۲ تا ۵ سال فقط با دستور پزشک. ⚠️ خواب‌آلودگی، خشکی دهان، تاری دید، احتباس ادرار و تاکی‌کاردی ممکن است ایجاد شود.

⚠️ در برخی کودکان به جای خواب‌آلودگی، تحریک‌پذیری paradoxical دیده می‌شود.

⛔ برای ایجاد خواب در کودکان نباید به‌صورت روتین استفاده شود.

⚠️ همزمانی با سایر آنتی‌هیستامین‌ها یا داروهای CNS depressant می‌تواند sedation را افزایش دهد.

💊 دوز وزن‌محور مرجع: ۵ mg/kg در ۲۴ ساعت با سقف ۳۰۰ mg/day.`,

                        strengths: [
                            {
                                id: "dph_12_5",
                                label: "12.5 mg / 5 mL",
                                mgPerMl: 12.5 / 5
                            }
                        ],

                        indications: [
                            {
                                id: "ind_dph_1",
                                name: "آلرژی حاد (هر ۶ ساعت)",
                                minAgeYears: 2,
                                mgPerKgPerDay: 5,
                                dosesPerDay: 4,
                                duration: 3,
                                maxDoseMg: 50,
                                maxDailyMg: 300
                            }
                        ]
                    },

                    {
                        id: "chlorpheniramine",
                        name: "Chlorpheniramine (کلرفنیرامین)",
                        requiresAgeInput: true,

                        notes: `✅ گروه دارویی: آنتی‌هیستامین نسل اول.

✅ کاربرد: رینیت آلرژیک، عطسه و آبریزش بینی در موارد مناسب.

⚠️ خواب‌آلودگی، خشکی دهان و سایر عوارض آنتی‌کولینرژیک ممکن است رخ دهند.

⚠️ در بعضی کودکان تحریک‌پذیری paradoxical دیده می‌شود.

❗ ترکیب با سایر آنتی‌هیستامین‌ها یا داروهای سرماخوردگی ممکن است باعث دریافت تکراری ماده مؤثره شود.

🩺 در گلوکوم، احتباس ادرار و مصرف همزمان داروهای آرام‌بخش احتیاط لازم است.`,

                        strengths: [
                            {
                                id: "cpm_2",
                                label: "2 mg / 5 mL",
                                mgPerMl: 2 / 5
                            }
                        ],

                        indications: [
                            {
                                id: "ind_cpm_1",
                                name: "علائم آلرژیک (هر ۶ ساعت)",
                                minAgeYears: 2,
                                mgPerKgPerDay: 0.35,
                                dosesPerDay: 4,
                                duration: 5,
                                maxDailyMg: 12,
                                maxDailyMgUnder6: 6
                            }
                        ]
                    },

                    {
                        id: "hydroxyzine",
                        name: "Hydroxyzine (هیدروکسی‌زین)",
                        requiresAgeInput: true,

                        notes: `✅ گروه دارویی: آنتی‌هیستامین نسل اول با اثر آرام‌بخش.

✅ کاربرد: خارش شدید پوست و بعضی واکنش‌های آلرژیک.

⚠️ خواب‌آلودگی و کاهش سطح هوشیاری ممکن است قابل توجه باشد.

⚠️ خشکی دهان، تاری دید، یبوست و تاکی‌کاردی نیز ممکن است رخ دهد.

⚠️ در Long QT، بیماری قلبی و همراه داروهای طولانی‌کننده QT احتیاط لازم است.

❗ همراهی با سایر داروهای خواب‌آور می‌تواند sedation را تشدید کند.`,

                        strengths: [
                            {
                                id: "hyd_10",
                                label: "10 mg / 5 mL",
                                mgPerMl: 10 / 5
                            }
                        ],

                        indications: [
                            {
                                id: "ind_hyd_1",
                                name: "خارش و کهیر (هر ۶ ساعت)",
                                minAgeYears: 2,
                                mgPerKgPerDay: 2,
                                dosesPerDay: 4,
                                duration: 5,
                                maxDailyMg: 100,
                                maxDailyMgUnder6: 50
                            }
                        ]
                    },

                    {
                        id: "pseudoephedrine",
                        name: "Pseudoephedrine (پسودوافدرین)",

                        doseMode: "ageInWeight",

                        notes: `✅ ضداحتقان سمپاتومیمتیک؛ دوزهای زیر از برچسب محلول ۱۵ mg/5mL استخراج شده‌اند.

💊 ۴ تا ۵ سال: ۱۵ mg؛ ۶ تا ۱۱ سال: ۳۰ mg؛ ۱۲ سال به بالا: ۶۰ mg در هر نوبت، هر ۴ تا ۶ ساعت، حداکثر ۴ نوبت در ۲۴ ساعت.

⛔ در کودک زیر ۴ سال در این رژیم مصرف نشود. در فشارخون بالا، بیماری قلبی، پرکاری تیروئید، دیابت و بیماری عروق محیطی ارزیابی شود؛ با MAOI یا تا ۱۴ روز پس از قطع آن ممنوع.

⚠️ بی‌خوابی، تحریک‌پذیری، تپش قلب و افزایش فشارخون را پایش کنید؛ غلظت محصول و مجموع پسودوافدرین تمام فرآورده‌ها را بررسی کنید.`,

                        strengths: [
                            {
                                id: "pse_15",
                                label: "15 mg / 5 mL",
                                mgPerMl: 15 / 5
                            },
                            {
                                id: "pse_30",
                                label: "30 mg / 5 mL",
                                mgPerMl: 30 / 5
                            }
                        ],

                        indications: [{
id:"ind_pse_age",name:"احتقان بینی (دوز سن‌محور)",
ageBands:[
{minAge:4,maxAge:5.99,mgPerDose:15,dosesPerDay:4,intervalLabel:"هر ۴ تا ۶ ساعت؛ حداکثر ۴ نوبت در روز",note:"۱۵ mg در هر نوبت."},
{minAge:6,maxAge:11.99,mgPerDose:30,dosesPerDay:4,intervalLabel:"هر ۴ تا ۶ ساعت؛ حداکثر ۴ نوبت در روز",note:"۳۰ mg در هر نوبت."},
{minAge:12,maxAge:18,mgPerDose:60,dosesPerDay:4,intervalLabel:"هر ۴ تا ۶ ساعت؛ حداکثر ۴ نوبت در روز",note:"۶۰ mg در هر نوبت؛ حداکثر ۲۴۰ mg/day فقط در صورت تطبیق با برچسب فرآورده."}],
warning:"زیر ۴ سال در این الگوریتم دوز توصیه نمی‌شود. سقف تعداد نوبت و عوامل خطر قلبی/فشارخون بررسی شود."
}]
                    }
,
                    {
                        id: "desloratadine",
                        name: "Desloratadine (دسلوراتادین)",
                        doseMode: "ageInWeight",
                        notes: `✅ آنتی‌هیستامین نسل دوم؛ برای رینیت آلرژیک و کهیر.

💊 دوز خوراکی بر اساس سن: ۶ تا کمتر از ۱۲ ماه، ۱ میلی‌گرم روزانه؛ ۱ تا کمتر از ۶ سال، ۱٫۲۵ میلی‌گرم روزانه؛ ۶ تا کمتر از ۱۲ سال، ۲٫۵ میلی‌گرم روزانه؛ از ۱۲ سالگی، ۵ میلی‌گرم روزانه.

⚠️ خواب‌آلودگی، سردرد، خشکی دهان و ناراحتی گوارشی ممکن است رخ دهد. در اختلال عملکرد کبد یا کلیه احتیاط شود.

📌 دوز زیر ۶ ماه در این ابزار تعریف نشده است. غلظت فرآورده پیش از محاسبه کنترل شود.`,
                        strengths: [
                            { id: "des_2_5", label: "2.5 mg / 5 mL", mgPerMl: 0.5 }
                        ],
                        indications: [
                            {
                                id: "ind_desloratadine_age",
                                name: "رینیت آلرژیک / کهیر (دوز بر اساس سن)",
                                ageBands: [
                                    { minAge: 0.5, maxAge: 1, ageUpperExclusive: true, mgPerDose: 1, dosesPerDay: 1, intervalLabel: "روزانه یک‌بار", note: "۱ میلی‌گرم (۲ میلی‌لیتر) روزانه." },
                                    { minAge: 1, maxAge: 6, ageUpperExclusive: true, mgPerDose: 1.25, dosesPerDay: 1, intervalLabel: "روزانه یک‌بار", note: "۱٫۲۵ میلی‌گرم (۲٫۵ میلی‌لیتر) روزانه." },
                                    { minAge: 6, maxAge: 12, ageUpperExclusive: true, mgPerDose: 2.5, dosesPerDay: 1, intervalLabel: "روزانه یک‌بار", note: "۲٫۵ میلی‌گرم (۵ میلی‌لیتر) روزانه." },
                                    { minAge: 12, maxAge: 18, mgPerDose: 5, dosesPerDay: 1, intervalLabel: "روزانه یک‌بار", note: "۵ میلی‌گرم (۱۰ میلی‌لیتر) روزانه." }
                                ],
                                warning: "زیر ۶ ماه دوز توصیه‌شده‌ای در این مدخل تعریف نشده است."
                            }
                        ]
                    }                ];
