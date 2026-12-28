const persianMap = {
                '0':'۰',
                '1':'۱',
                '2':'۲',
                '3':'۳',
                '4':'۴',
                '5':'۵',
                '6':'۶',
                '7':'۷',
                '8':'۸',
                '9':'۹'
            };

            export function formatUiText(value) {
                let text = String(value ?? '');
                const replacements = [
                    [/infantile hypertrophic pyloric stenosis/gi, 'تنگی هیپرتروفیک پیلور در شیرخواران'],
                    [/Clostridioides difficile/gi, 'کلستریدیوئیدس دیفیسیل'],
                    [/cefuroxime axetil/gi, 'سفوروکسیم آکستیل'],
                    [/acute abdomen/gi, 'شکم حاد'],
                    [/CNS depressant/gi, 'داروی تضعیف‌کننده سیستم عصبی مرکزی'],
                    [/QT-prolonging/gi, 'طولانی‌کننده فاصله QT'],
                    [/Long QT/gi, 'طولانی بودن فاصله QT'],
                    [/mg\s*\/\s*kg\s*\/\s*day/gi, 'میلی‌گرم به‌ازای کیلوگرم در شبانه‌روز'],
                    [/mg\s*\/\s*kg\s*\/\s*dose/gi, 'میلی‌گرم به‌ازای کیلوگرم در هر نوبت'],
                    [/mg\s*\/\s*kg(?!\s*\/)/gi, 'میلی‌گرم به‌ازای کیلوگرم'],
                    [/mL\s*\/\s*kg(?!\s*\/)/gi, 'میلی‌لیتر به‌ازای کیلوگرم'],
                    [/mL\s*\/\s*kg\s*\/\s*day/gi, 'میلی‌لیتر به‌ازای کیلوگرم در شبانه‌روز'],
                    [/mg\s*\/\s*day/gi, 'میلی‌گرم در شبانه‌روز'],
                    [/mL\s*\/\s*day/gi, 'میلی‌لیتر در شبانه‌روز'],
                    [/mg\s*\/\s*dose/gi, 'میلی‌گرم در هر نوبت'],
                    [/mg\s*\/\s*mL/gi, 'میلی‌گرم در هر میلی‌لیتر'],
                    [/mg\s*\/\s*(\d+(?:\.\d+)?)\s*mL/gi, 'میلی‌گرم در $1 میلی‌لیتر'],
                    [/G6PD/gi, 'گلوکز-۶-فسفات دهیدروژناز'],
                    [/Acetaminophen/gi, 'استامینوفن'], [/Dextromethorphan/gi, 'دکسترومتورفان'],
                    [/Diphenhydramine/gi, 'دیفن‌هیدرامین'], [/Chlorpheniramine/gi, 'کلرفنیرامین'],
                    [/Pseudoephedrine/gi, 'پسودوافدرین'], [/Phenylephrine/gi, 'فنیل‌افرین'],
                    [/Guaifenesin/gi, 'گایافنزین'], [/Theophylline/gi, 'تئوفیلین'],
                    [/dicycloverine/gi, 'دایسیکلوورین'], [/dicyclomine/gi, 'دیسیکلومین'],
                    [/Cryptosporidium/gi, 'کریپتوسپوریدیوم'], [/Giardia lamblia/gi, 'ژیاردیا لامبلیا'],
                    [/warfarin/gi, 'وارفارین'], [/extrapyramidal/gi, 'خارج‌هرمی'],
                    [/hypertrophic/gi, 'هیپرتروفیک'], [/pyloric stenosis/gi, 'تنگی پیلور'],
                    [/paradoxical/gi, 'متناقض'], [/overdose/gi, 'مصرف بیش‌ازحد'],
                    [/sedation/gi, 'آرام‌بخشی'], [/cutoff/gi, 'مرز سنی'],
                    [/depressant/gi, 'تضعیف‌کننده'], [/phosphate/gi, 'فسفات'],
                    [/NSAID/gi, 'داروی ضدالتهاب غیراستروئیدی'],
                    [/MAOI/gi, 'مهارکننده مونوآمین اکسیداز'],
                    [/SSRI/gi, 'مهارکننده انتخابی بازجذب سروتونین'],
                    [/SNRI/gi, 'مهارکننده بازجذب سروتونین و نوراپی‌نفرین'],
                    [/MRSA/gi, 'استافیلوکوک اورئوس مقاوم به متی‌سیلین'],
                    [/GERD/gi, 'ریفلاکس معده به مری'], [/CNS/gi, 'سیستم عصبی مرکزی'],
                    [/ORS/gi, 'محلول خوراکی جبران آب و املاح'],
                    [/TDM/gi, 'پایش غلظت سرمی دارو'],
                    [/GTFCC/gi, 'کارگروه جهانی کنترل وبا'],
                    [/SmPC/gi, 'خلاصه مشخصات فرآورده'],
                    [/FDA/gi, 'سازمان غذا و داروی آمریکا'],
                    [/CDC/gi, 'مرکز کنترل و پیشگیری بیماری‌ها'],
                    [/Codeine/gi, 'کدئین'], [/TMP/gi, 'تری‌متوپریم'],
                    [/\band\b/gi, 'و'], [/\bor\b/gi, 'یا'], [/\bwith\b/gi, 'با'], [/\bfor\b/gi, 'برای'],
                    [/\byears?\b/gi, 'سال'], [/\bmonths?\b/gi, 'ماه'], [/\bweeks?\b/gi, 'هفته'], [/\bhours?\b/gi, 'ساعت'],
                    [/ES-(\d+)/gi, 'ای‌اس-$1'],
                    [/Unit/gi, 'واحد'], [/\bAOM\b/gi, 'اوتیت میانی حاد'],
                    [/\bUTI\b/gi, 'عفونت ادراری'], [/\bOD\b/gi, 'روزی یک‌بار'],
                    [/\bIV\b/gi, 'وریدی'], [/\bPO\b/gi, 'خوراکی'],
                    [/\bK\s*\/\s*Mg\b/gi, 'پتاسیم و منیزیم'],
                    [/\bmg\b/gi, 'میلی‌گرم'], [/\bmL\b/gi, 'میلی‌لیتر'],
                    [/\bkg\b/gi, 'کیلوگرم'], [/\bg\b/gi, 'گرم'],
                    [/\bday\b/gi, 'روز'], [/\bdose\b/gi, 'نوبت مصرف']
                ];
                for (const [pattern, replacement] of replacements) text = text.replace(pattern, replacement);
                text = text.replace(/(\d),(\d{3})(?!\d)/g, '$1٬$2');
                text = text.replace(/(\d)\.(\d)/g, '$1٫$2');
                text = text.replace(/(\d)\s*mL\b/gi, '$1 میلی‌لیتر');
                text = text.replace(/(\d)\s*mg\b/gi, '$1 میلی‌گرم');
                text = text.replace(/(\d)\s*-\s*(\d)/g, '$1 تا $2');
                text = text.replace(/\s*\/\s*/g, ' و ');
                text = text.replace(/\s*;\s*/g, '؛ ');
                text = text.replace(/[0-9]/g, digit => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
                text = text.replace(/([۰-۹0-9])(میلی‌لیتر|میلی‌گرم)/g, '$1 $2');
                text = text.replace(/عفونت ادراریها/g, 'عفونت‌های ادراری');
                text = text.replace(/[ \t]{2,}/g, ' ').replace(/،\s*،/g, '،').trim();
                return text;
            }

            export function formatStrengthLabel(value) {
                let text = String(value ?? '');
                text = text.replace(/(\d[\d,]*(?:\.\d+)?)\s*mg\s*\/\s*(\d+(?:\.\d+)?)\s*mL/gi, '$1 میلی‌گرم در $2 میلی‌لیتر');
                text = text.replace(/(\d[\d,]*(?:\.\d+)?)\s*Unit\s*\/\s*(\d+(?:\.\d+)?)\s*mL/gi, '$1 واحد در $2 میلی‌لیتر');
                text = text.replace(/(\d+(?:\.\d+)?)\s*g\s*\/\s*(\d+(?:\.\d+)?)\s*mL/gi, '$1 گرم در $2 میلی‌لیتر');
                text = text.replace(/(\d+(?:\.\d+)?)\s*mg\s*\/\s*mL/gi, '$1 میلی‌گرم در هر میلی‌لیتر');
                text = text.replace(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/g, '$1 + $2');
                return formatUiText(text);
            }

            export function toFaDigits(num) {
                if (
                    num === undefined ||
                    num === null ||
                    isNaN(num)
                ) {
                    return '';
                }

                return num
                    .toString()
                    .replace(/[0-9]/g, d => persianMap[d]);
            }

            export function formatDoseNumber(value) {
                const n=Number(value); if(!Number.isFinite(n)) return '—';
                return toFaDigits(Number(n.toFixed(Math.abs(n)<1?2:1)));
            }
            export function renderDoseResult(target, title, items, notice = '') {
                const heading = document.createElement('span');
                heading.className = 'result-heading';
                heading.textContent = formatUiText(title);

                const grid = document.createElement('div');
                grid.className = 'result-grid';

                items.forEach(item => {
                    const cell = document.createElement('div');
                    cell.className = 'result-item' + (item.primary ? ' result-primary' : '');

                    const label = document.createElement('span');
                    label.className = 'result-label';
                    label.textContent = formatUiText(item.label);

                    const value = document.createElement('span');
                    value.className = 'result-value';
                    value.dir = 'auto';
                    value.textContent = formatUiText(item.value);

                    cell.append(label, value);
                    grid.appendChild(cell);
                });

                target.replaceChildren(heading, grid);

                if (notice) {
                    const noticeElement = document.createElement('span');
                    noticeElement.className = 'result-notice';
                    noticeElement.textContent = formatUiText(notice);
                    target.appendChild(noticeElement);
                }

                target.classList.remove('hidden');
            }
            export function displayDrugName(name) {
                const text=String(name||''); const open=text.indexOf('('), close=text.lastIndexOf(')');
                if(open>=0&&close>open){const fa=text.slice(open+1,close);if(/[\u0600-\u06FF]/.test(fa))return fa;}
                return name;
            }

            export function componentDoseSummary(strength, volumes) {
                if (!Array.isArray(strength.components) || !strength.components.length) return '';
                return strength.components.map(c => {
                    const vals = volumes.map(v => Number((c.mgPerMl * v).toFixed(2)));
                    const amount = vals[0] === vals[1] ? formatDoseNumber(vals[0]) : formatDoseNumber(vals[0])+'–'+formatDoseNumber(vals[1]);
                    return c.name+': '+amount+' '+(c.unit || 'mg');
                }).join('؛ ');
            }
            export function formatDoseRange(values,unit='mg') {
                const a=Number(values[0]),b=Number(values.length>1?values[1]:values[0]);
                return (a===b?formatDoseNumber(a):formatDoseNumber(a)+'–'+formatDoseNumber(b))+' '+unit;
            }
