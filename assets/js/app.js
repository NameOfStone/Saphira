/* منطق رابط کاربری سافیرا؛ داده‌ها از drug-data.js بارگذاری می‌شوند. */
const DRUGS_DB = window.SAPHIRA_DRUGS_DB;
if (!DRUGS_DB) throw new Error('Saphira drug data failed to load.');

        document.addEventListener('DOMContentLoaded', () => {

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

            function formatUiText(value) {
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

            function formatStrengthLabel(value) {
                let text = String(value ?? '');
                text = text.replace(/(\d[\d,]*(?:\.\d+)?)\s*mg\s*\/\s*(\d+(?:\.\d+)?)\s*mL/gi, '$1 میلی‌گرم در $2 میلی‌لیتر');
                text = text.replace(/(\d[\d,]*(?:\.\d+)?)\s*Unit\s*\/\s*(\d+(?:\.\d+)?)\s*mL/gi, '$1 واحد در $2 میلی‌لیتر');
                text = text.replace(/(\d+(?:\.\d+)?)\s*g\s*\/\s*(\d+(?:\.\d+)?)\s*mL/gi, '$1 گرم در $2 میلی‌لیتر');
                text = text.replace(/(\d+(?:\.\d+)?)\s*mg\s*\/\s*mL/gi, '$1 میلی‌گرم در هر میلی‌لیتر');
                text = text.replace(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/g, '$1 + $2');
                return formatUiText(text);
            }

            function toFaDigits(num) {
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

            function formatDoseNumber(value) {
                const n=Number(value); if(!Number.isFinite(n)) return '—';
                return toFaDigits(Number(n.toFixed(Math.abs(n)<1?2:1)));
            }
            function renderDoseResult(target, title, items, notice = '') {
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
            function displayDrugName(name) {
                const text=String(name||''); const open=text.indexOf('('), close=text.lastIndexOf(')');
                if(open>=0&&close>open){const fa=text.slice(open+1,close);if(/[\u0600-\u06FF]/.test(fa))return fa;}
                return name;
            }

            function componentDoseSummary(strength, volumes) {
                if (!Array.isArray(strength.components) || !strength.components.length) return '';
                return strength.components.map(c => {
                    const vals = volumes.map(v => Number((c.mgPerMl * v).toFixed(2)));
                    const amount = vals[0] === vals[1] ? formatDoseNumber(vals[0]) : formatDoseNumber(vals[0])+'–'+formatDoseNumber(vals[1]);
                    return c.name+': '+amount+' '+(c.unit || 'mg');
                }).join('؛ ');
            }
            function formatDoseRange(values,unit='mg') {
                const a=Number(values[0]),b=Number(values.length>1?values[1]:values[0]);
                return (a===b?formatDoseNumber(a):formatDoseNumber(a)+'–'+formatDoseNumber(b))+' '+unit;
            }

            const validationMessage = document.getElementById('validationMessage');

            function showValidationMessage(message) {
                validationMessage.textContent = String(message);
                validationMessage.classList.remove('hidden');
                validationMessage.focus({ preventScroll: true });
                validationMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                return false;
            }

            function clearValidationMessage() {
                validationMessage.textContent = '';
                validationMessage.classList.add('hidden');
            }

            const DOM = {
                themeSwitch: document.getElementById('themeSwitch'),
                themeIcon: document.getElementById('themeIcon'),

                tabWeight: document.getElementById('tabWeight'),
                tabAge: document.getElementById('tabAge'),
                tabInjectable: document.getElementById('tabInjectable'),

                weightMode: document.getElementById('weightMode'),
                ageMode: document.getElementById('ageMode'),

                catBtns: document.querySelectorAll('.cat-btn'),

                drugSelect: document.getElementById('drugSelect'),
                weightInput: document.getElementById('weightInput'),
                weightChips: document.querySelectorAll('.weight-chip'),

                doseAgeWrapper: document.getElementById('doseAgeWrapper'),
                doseAgeInput: document.getElementById('doseAgeInput'),

                strengthWrapper: document.getElementById('strengthWrapper'),
                strengthSelect: document.getElementById('strengthSelect'),

                diseaseWrapper: document.getElementById('diseaseWrapper'),
                diseaseSelect: document.getElementById('diseaseSelect'),

                drugNotesWrapper: document.getElementById('drugNotesWrapper'),
                drugNotes: document.getElementById('drugNotes'),

                doseInfoWrapper: document.getElementById('doseInfoWrapper'),
                doseInfo: document.getElementById('doseInfo'),

                calcBtnWeight: document.getElementById('calcBtnWeight'),
                resetBtnWeight: document.getElementById('resetBtnWeight'),
                resultWeight: document.getElementById('resultWeight'),

                ageDrugSelect: document.getElementById('ageDrugSelect'),
                ageInput: document.getElementById('ageInput'),

                ageDrugNotesWrapper: document.getElementById('ageDrugNotesWrapper'),
                ageDrugNotes: document.getElementById('ageDrugNotes'),

                ageStrengthWrapper: document.getElementById('ageStrengthWrapper'),
                ageStrengthSelect: document.getElementById('ageStrengthSelect'),

                calcBtnAge: document.getElementById('calcBtnAge'),
                resetBtnAge: document.getElementById('resetBtnAge'),
                resultAge: document.getElementById('resultAge')
            };

            DOM.weightMode.addEventListener('input', clearValidationMessage);
            DOM.weightMode.addEventListener('change', clearValidationMessage);
            DOM.ageMode.addEventListener('input', clearValidationMessage);
            DOM.ageMode.addEventListener('change', clearValidationMessage);

            let currentCategory = 'antibiotic';
            let lastOralCategory = 'antibiotic';
            let currentDrugWeight = null;
            let currentDrugAge = null;

            function syncWeightChips() {
                const entered = DOM.weightInput.value.trim();
                DOM.weightChips.forEach(chip => {
                    const selected = entered !== '' && Number(entered) === Number(chip.dataset.weight);
                    chip.classList.toggle('active', selected);
                    chip.setAttribute('aria-pressed', String(selected));
                });
            }

            DOM.weightChips.forEach(chip => {
                chip.addEventListener('click', () => {
                    DOM.weightInput.value = chip.dataset.weight;
                    syncWeightChips();
                    DOM.weightInput.focus();
                    DOM.resultWeight.classList.add('hidden');
                });
            });
            DOM.weightInput.addEventListener('input', () => {
                syncWeightChips();
                DOM.resultWeight.classList.add('hidden');
            });

            function registerAppServiceWorker() {
                if ('serviceWorker' in navigator && location.protocol === 'https:') {
                    navigator.serviceWorker.register('./sw.js').catch(() => {});
                }
            }

            /* =====================================================
               Theme
               ===================================================== */

            function initTheme() {
                try {
                    const savedTheme =
                        localStorage.getItem('theme') || 'light';

                    document.body.setAttribute(
                        'data-theme',
                        savedTheme
                    );

                    DOM.themeSwitch.checked =
                        savedTheme === 'dark';

                    DOM.themeIcon.textContent =
                        savedTheme === 'dark' ? '🌙' : '☀️';

                } catch(e) {}

                DOM.themeSwitch.addEventListener('change', (e) => {

                    const theme =
                        e.target.checked ? 'dark' : 'light';

                    document.body.setAttribute(
                        'data-theme',
                        theme
                    );

                    DOM.themeIcon.textContent =
                        theme === 'dark' ? '🌙' : '☀️';

                    try {
                        localStorage.setItem('theme', theme);
                    } catch(e) {}
                });
            }

            /* =====================================================
               Tab switching
               ===================================================== */

            function setTopTab(activeTab) {
                [DOM.tabWeight, DOM.tabAge, DOM.tabInjectable].forEach(tab => {
                    const selected = tab === activeTab;
                    tab.classList.toggle('active', selected);
                    tab.setAttribute('aria-selected', String(selected));
                });
                DOM.ageMode.classList.toggle('hidden', activeTab !== DOM.tabAge);
                DOM.weightMode.classList.toggle('hidden', activeTab === DOM.tabAge);
                DOM.weightMode.setAttribute('aria-labelledby', activeTab.id === 'tabAge' ? 'tabWeight' : activeTab.id);
                document.getElementById('injectableWarning').classList.toggle('hidden', activeTab !== DOM.tabInjectable);
            }

            DOM.tabWeight.addEventListener('click', () => {
                setTopTab(DOM.tabWeight);
                document.getElementById('categoryTabs').classList.remove('hidden');
                currentCategory = lastOralCategory;
                loadWeightDrugs(currentCategory);
            });

            DOM.tabAge.addEventListener('click', () => {
                setTopTab(DOM.tabAge);
                document.getElementById('categoryTabs').classList.add('hidden');
            });

            DOM.tabInjectable.addEventListener('click', () => {
                setTopTab(DOM.tabInjectable);
                document.getElementById('categoryTabs').classList.add('hidden');
                currentCategory = 'injectable';
                loadWeightDrugs('injectable');
            });

            /* =====================================================
               Weight-based drug loading
               ===================================================== */

            function loadWeightDrugs(category) {

                DOM.drugSelect.innerHTML =
                    '<option value="">-- لطفاً یک دارو انتخاب کنید --</option>';

                const drugs =
                    DRUGS_DB.weightBased[category] || [];

                drugs.forEach(d => {

                    const opt =
                        document.createElement('option');

                    opt.value = d.id;
                    opt.textContent = displayDrugName(d.name);

                    DOM.drugSelect.appendChild(opt);
                });

                resetWeightFields(false);
                currentDrugWeight = null;
            }

            DOM.catBtns.forEach(btn => {

                btn.addEventListener('click', (e) => {

                    DOM.catBtns.forEach(b => {
                        b.classList.remove('active');
                        b.setAttribute('aria-pressed', 'false');
                    });

                    e.currentTarget.classList.add('active');
                    e.currentTarget.setAttribute('aria-pressed', 'true');

                    currentCategory =
                        e.currentTarget.dataset.cat;
                    lastOralCategory = currentCategory;

                    loadWeightDrugs(currentCategory);
                });
            });

            /* =====================================================
               Drug selection
               ===================================================== */

            DOM.drugSelect.addEventListener('change', (e) => {

                resetWeightFields(false);

                const drugId =
                    e.target.value;

                if (!drugId) {
                    currentDrugWeight = null;
                    return;
                }

                currentDrugWeight =
                    DRUGS_DB
                        .weightBased[currentCategory]
                        .find(d => d.id === drugId);

                if (!currentDrugWeight) {
                    return;
                }

                DOM.drugNotes.textContent =
                    formatUiText(currentDrugWeight.notes || '');

                DOM.drugNotesWrapper.classList.remove('hidden');

                /*
                 * داروهایی که در بخش وزن انتخاب می‌شوند
                 * ولی برای دوز صحیح نیاز به سن دارند
                 */
                if (
                    currentDrugWeight.doseMode === 'ageInWeight' ||
                    currentDrugWeight.doseMode === 'perDose' ||
                    currentDrugWeight.requiresAgeInput
                ) {

                    DOM.doseAgeWrapper.classList.remove('hidden');

                } else {

                    DOM.doseAgeWrapper.classList.add('hidden');
                    DOM.doseAgeInput.value = '';
                }

                currentDrugWeight.strengths.forEach(s => {

                    const opt =
                        document.createElement('option');

                    opt.value = s.id;
                    opt.textContent = formatStrengthLabel(s.label);

                    DOM.strengthSelect.appendChild(opt);
                });

                DOM.strengthWrapper.classList.remove('hidden');

                DOM.diseaseSelect.innerHTML =
                    '<option value="">-- اندیکاسیون را انتخاب کنید --</option>';

                currentDrugWeight.indications.forEach(i => {

                    const opt =
                        document.createElement('option');

                    opt.value = i.id;
                    opt.textContent = formatUiText(i.name);

                    DOM.diseaseSelect.appendChild(opt);
                });

                if (currentDrugWeight.indications.length) {

                    DOM.diseaseWrapper.classList.remove('hidden');

                } else {

                    DOM.diseaseWrapper.classList.add('hidden');
                }
            });

            /* =====================================================
               Indication selection
               ===================================================== */

            DOM.diseaseSelect.addEventListener('change', (e) => {

                const indId =
                    e.target.value;

                if (!indId) {

                    DOM.doseInfoWrapper.classList.add('hidden');
                    return;
                }

                if (!currentDrugWeight) {
                    return;
                }

                const ind =
                    currentDrugWeight.indications
                        .find(i => i.id === indId);

                if (!ind) {
                    return;
                }

                // Restrict combination-product strengths when the selected regimen requires a specific component ratio.
                if (Array.isArray(ind.allowedStrengthIds)) {
                    const allowed = currentDrugWeight.strengths.filter(st => ind.allowedStrengthIds.includes(st.id));
                    DOM.strengthSelect.innerHTML = "";
                    allowed.forEach(st => {
                        const opt = document.createElement('option');
                        opt.value = st.id;
                        opt.textContent = formatStrengthLabel(st.label);
                        DOM.strengthSelect.appendChild(opt);
                    });
                    DOM.strengthWrapper.classList.toggle('hidden', allowed.length === 0);
                    if (!allowed.length) return showValidationMessage("برای این رژیم، غلظت فرآورده مناسب در دیتابیس تعریف نشده است.");
                } else if (currentDrugWeight.doseMode !== 'perDose') {
                    DOM.strengthSelect.innerHTML = "";
                    currentDrugWeight.strengths.forEach(st => {
                        const opt = document.createElement('option');
                        opt.value = st.id;
                        opt.textContent = formatStrengthLabel(st.label);
                        DOM.strengthSelect.appendChild(opt);
                    });
                    DOM.strengthWrapper.classList.remove('hidden');
                }

                if (currentDrugWeight.doseMode === 'perDose') {
                    const matching = currentDrugWeight.strengths.filter(s => s.route === ind.route);
                    DOM.strengthSelect.innerHTML = "";
                    matching.forEach(s => {
                        const opt = document.createElement('option');
                        opt.value = s.id;
                        opt.textContent = formatStrengthLabel(s.label);
                        DOM.strengthSelect.appendChild(opt);
                    });
                    DOM.strengthWrapper.classList.toggle('hidden', matching.length === 0);
                    const doseLabel = ind.doseMin === ind.doseMax ? `${ind.doseMin} mg/kg/dose` : `${ind.doseMin}–${ind.doseMax} mg/kg/dose`;
                    const routeLabel = ind.route === 'IV' ? 'انفوزیون وریدی' : ind.route === 'IM' ? 'تزریق عضلانی' : ind.route === 'IV/IM' ? 'تزریق وریدی یا عضلانی' : 'خوراکی';
                    DOM.doseInfo.textContent = formatUiText(`پایه رفرنس: ${doseLabel}؛ مسیر: ${routeLabel}؛ ${ind.frequencyLabel || (ind.frequencyHours ? "هر "+ind.frequencyHours+" ساعت" : "تک‌دوز")}؛ مدت: ${ind.duration}.${ind.maxDoseMg ? " سقف هر نوبت: "+ind.maxDoseMg+" mg." : ""}`);
                    DOM.doseInfoWrapper.classList.remove('hidden');
                    return;
                }

                /* لاکتولوز: دوز حجمی */
                if (ind.unit === 'mL/kg/day') {

                    DOM.doseInfo.textContent = formatUiText(`پایه رفرنس: ${toFaDigits(ind.volumeMlPerKgPerDay)} mL/kg/day در ${toFaDigits(ind.dosesPerDay)} دوز منقسم.`);

                    DOM.doseInfoWrapper.classList.remove('hidden');
                    return;
                }

                /* داروهای سن‌محور داخل حالت وزن */
                if (
                    currentDrugWeight.doseMode ===
                    'ageInWeight'
                ) {

                    DOM.doseInfo.innerHTML =
                        `دوز این دارو بر اساس سن تعیین می‌شود. سن کودک را وارد کنید تا دوز صحیح بر اساس گروه سنی محاسبه شود.`;

                    DOM.doseInfoWrapper.classList.remove('hidden');
                    return;
                }

                const doseUnit = ind.doseUnit || 'mg';
                const dosePerKg = Number(ind.mgPerKgPerDay) / Number(ind.dosesPerDay);
                const frequencyHours = 24 / Number(ind.dosesPerDay);
                DOM.doseInfo.textContent = formatUiText(`دوز پایه: ${toFaDigits(Number(dosePerKg.toFixed(3)))} ${doseUnit}/kg/dose؛ ${Number.isInteger(frequencyHours) ? 'هر '+toFaDigits(frequencyHours)+' ساعت' : toFaDigits(ind.dosesPerDay)+' نوبت در روز'}.`);
                DOM.doseInfoWrapper.classList.remove('hidden');
            });

            /* =====================================================
               Weight calculation
               ===================================================== */

            DOM.calcBtnWeight.addEventListener('click', () => {

                const weight =
                    parseFloat(DOM.weightInput.value);

                const strengthId =
                    DOM.strengthSelect.value;

                const indId =
                    DOM.diseaseSelect.value;

                if (
                    isNaN(weight) ||
                    weight <= 0
                ) {
                    return showValidationMessage(
                        "لطفاً وزن معتبر وارد کنید."
                    );
                }

                if (!currentDrugWeight) {
                    return showValidationMessage(
                        "لطفاً ابتدا دارو را انتخاب کنید."
                    );
                }

                if (!strengthId || !indId) {
                    return showValidationMessage(
                        "تکمیل فیلدهای دارو، غلظت و اندیکاسیون الزامی است."
                    );
                }

                const strength =
                    currentDrugWeight.strengths
                        .find(s => s.id === strengthId);

                const ind =
                    currentDrugWeight.indications
                        .find(i => i.id === indId);

                if (!strength || !ind) {
                    return showValidationMessage(
                        "اطلاعات دوز انتخاب‌شده معتبر نیست."
                    );
                }
                if (!Number.isFinite(Number(strength.mgPerMl)) || Number(strength.mgPerMl) <= 0) {
                    return showValidationMessage("غلظت فرآورده در داده‌های دارویی معتبر نیست؛ محاسبه انجام نشد.");
                }
                if (Array.isArray(ind.allowedStrengthIds) && !ind.allowedStrengthIds.includes(strength.id)) {
                    return showValidationMessage("برای این رژیم فقط فرآورده ES-600 با نسبت ۱۴ به ۱ مجاز است.");
                }

                if (currentDrugWeight.doseMode === 'perDose') {
                    const doseMin = Number(ind.doseMin);
                    const doseMax = Number(ind.doseMax);
                    const frequencyHours = Number(ind.frequencyHours);
                    if (!Number.isFinite(doseMin) || doseMin <= 0 ||
                        !Number.isFinite(doseMax) || doseMax < doseMin ||
                        !Number.isFinite(frequencyHours) || frequencyHours < 0) {
                        return showValidationMessage("پارامترهای دوز این رژیم کامل یا معتبر نیستند؛ محاسبه انجام نشد.");
                    }
                    if (ind.maxWeightKg && weight > ind.maxWeightKg) {
                        renderDoseResult(DOM.resultWeight, 'خارج از محدوده وزنی رژیم', [
                            {label:'وزن واردشده',value:toFaDigits(weight) + ' کیلوگرم'},
                            {label:'حداکثر وزن این رژیم',value:toFaDigits(ind.maxWeightKg) + ' کیلوگرم'},
                            {label:'دوز و حجم قابل استفاده',value:'۰؛ برای این وزن از رژیم بزرگسالان/پروتکل اختصاصی استفاده شود.',primary:true}
                        ], 'این رژیم برای وزن بالاتر از حد ثبت‌شده اعتبارسنجی نشده است.');
                        return;
                    }
                    const age = parseFloat(DOM.doseAgeInput.value);
                    if (!Number.isFinite(age) || age < 0) {
                        return showValidationMessage("سن کودک را بر حسب سال وارد کنید؛ برای مثال 0.5 یعنی ۶ ماه.");
                    }
                    const minAge = ind.minAgeYears ?? 0;
                    const maxAge = ind.maxAgeYears ?? Infinity;
                    const ageInvalid = age < minAge ||
                        (ind.ageUpperExclusive ? age >= maxAge : age > maxAge);
                    if (ageInvalid) {
                        renderDoseResult(DOM.resultWeight, 'خارج از محدوده سنی رژیم', [
                            {label:'سن واردشده',value:toFaDigits(age) + ' سال'},
                            {label:'محدوده این رژیم',value:toFaDigits(minAge) + ' تا ' + (ind.ageUpperExclusive ? 'کمتر از ' : '') + (Number.isFinite(maxAge) ? toFaDigits(maxAge) : 'بدون سقف اعلام‌شده') + ' سال'},
                            {label:'دوز و حجم قابل استفاده',value:'۰؛ برای این سن دوز توصیه‌شده‌ای در این رژیم تعریف نشده است.',primary:true}
                        ], 'عدد صفر به معنی عدم توصیه این رژیم در سن واردشده است؛ از دوز این بخش برای بیمار استفاده نکنید و رژیم متناسب با سن را از رفرنس اختصاصی بررسی کنید.');
                        return;
                    }
                    const rawMin = weight * ind.doseMin;
                    const rawMax = weight * ind.doseMax;
                    const dosesPerDay = ind.frequencyHours > 0 ? 24 / ind.frequencyHours : 1;
                    const dailyCap = Math.min(ind.maxDailyMgPerKg ? ind.maxDailyMgPerKg * weight : Infinity, ind.maxDailyMg || Infinity);
                    const effectiveDoseCap = Math.min(ind.maxDoseMg || Infinity, Number.isFinite(dailyCap) ? dailyCap / dosesPerDay : Infinity);
                    const mgMin = Math.min(rawMin, effectiveDoseCap);
                    const mgMax = Math.min(rawMax, effectiveDoseCap);
                    const mlMin = mgMin / strength.mgPerMl;
                    const mlMax = mgMax / strength.mgPerMl;
                    const fmt = n => toFaDigits(parseFloat(n.toFixed(n < 1 ? 2 : 1)));
                    const intervalText = ind.frequencyLabel || (ind.frequencyHours ? `هر ${toFaDigits(ind.frequencyHours)} ساعت` : "فقط یک نوبت");
                    const durationText = typeof ind.duration === "number" ? `${toFaDigits(ind.duration)} روز` : ind.duration;
                    const rangeDose = ind.doseMin !== ind.doseMax;
                    const doseText=rangeDose?`${fmt(mgMin)}–${fmt(mgMax)} mg`:`${fmt(mgMax)} mg`;
                    const volumeText=rangeDose?`${fmt(mlMin)}–${fmt(mlMax)} mL`:`${fmt(mlMax)} mL`;
                    const capText=rawMax>effectiveDoseCap?`سقف دوز مؤثر در هر نوبت ${toFaDigits(effectiveDoseCap)} میلی‌گرم است؛ محدودیت حداکثر روزانه در محاسبه لحاظ شده است.`:'';
                    renderDoseResult(DOM.resultWeight,'نتیجه محاسبه دوز',[
                        {label:'وزن کودک',value:`${toFaDigits(weight)} kg`},
                        {label:'سن کودک',value:`${toFaDigits(age)} سال`},
                        {label:'مقدار ماده مؤثره در هر نوبت',value:doseText},
                        {label:'حجم هر نوبت',value:volumeText,primary:true},
                        {label:'مبنای محاسبه',value:`${toFaDigits(ind.doseMin)}–${toFaDigits(ind.doseMax)} mg/kg/dose`},
                        {label:'مسیر مصرف',value:ind.route==='IV'?'انفوزیون وریدی':ind.route==='IM'?'تزریق عضلانی':ind.route==='IV/IM'?'تزریق وریدی یا عضلانی':'خوراکی'},
                        {label:'فاصله مصرف',value:intervalText},
                        ...(Number.isFinite(dailyCap)?[{label:'سقف کل روزانه',value:toFaDigits(dailyCap)+' mg در ۲۴ ساعت'}]:[]),
                        {label:'مدت درمان',value:durationText},
                        ...(ind.note?[{label:'نکته رژیم',value:formatUiText(ind.note)}]:[])
                    ],[capText].filter(Boolean).join(' '));
                    return;
                }

                /* محاسبه رژیم‌های سن‌محور و فرآورده‌های ترکیبی */
                if (currentDrugWeight.doseMode === 'ageInWeight') {
                    const age=parseFloat(DOM.doseAgeInput.value);
                    if(!Number.isFinite(age)||age<0) return showValidationMessage("سن کودک را بر حسب سال وارد کنید؛ برای مثال 0.5 یعنی ۶ ماه.");
                    const band=ind.ageBands&&ind.ageBands.find(b=>age>=b.minAge&&(b.ageUpperExclusive?age<b.maxAge:age<=b.maxAge));
                    if(!band){
                        renderDoseResult(DOM.resultWeight,'نتیجه ارزیابی سنی',[
                            {label:'سن کودک',value:toFaDigits(age)+' سال'},
                            {label:'وضعیت',value:'دوزی در این گروه سنی تعریف/توصیه نشده است.'},
                            {label:'حجم',value:'۰ mL؛ تا بررسی بروشور/رفرنس مصرف نشود.',primary:true}
                        ],'این بازه سنی در رژیم مرجع انتخاب‌شده قرار ندارد؛ منع مصرف و سن مجاز فرآورده را از بروشور بررسی کنید.');
                        return;
                    }
                    if(band.contraindicated){
                        renderDoseResult(DOM.resultWeight,'هشدار منع مصرف',[
                            {label:'سن کودک',value:toFaDigits(age)+' سال'},
                            {label:'وضعیت',value:'مصرف در این سن ممنوع است.'},
                            {label:'حجم قابل تجویز',value:'۰ mL',primary:true}
                        ]);
                        return;
                    }
                    const ds=Array.isArray(band.mgPerDose)?band.mgPerDose:(band.mgPerDose!==undefined?[band.mgPerDose]:[]);
                    let vs;
                    if(band.doseVolumeMl!==undefined) vs=Array.isArray(band.doseVolumeMl)?band.doseVolumeMl:[band.doseVolumeMl];
                    else if(ds.length) vs=ds.map(v=>v/strength.mgPerMl);
                    else return showValidationMessage("برای این گروه سنی مقدار دوز یا حجم در دیتابیس تعریف نشده است.");
                    const vr=vs.length>1?[Math.min(...vs),Math.max(...vs)]:[vs[0],vs[0]];
                    const componentText=componentDoseSummary(strength,vr);
                    const items=[
                        {label:'سن کودک',value:toFaDigits(age)+' سال'},
                        {label:'مقدار ماده مؤثره در هر نوبت',value:ds.length?formatDoseRange(ds,band.doseUnit||'mg'):'بر اساس حجم فرآورده'},
                        {label:'حجم هر نوبت',value:formatDoseRange(vr,'mL'),primary:true},
                        {label:'فاصله مصرف و حداکثر دفعات',value:band.intervalLabel||(band.dosesPerDay?'حداکثر '+toFaDigits(band.dosesPerDay)+' نوبت در روز':'طبق دستور رفرنس')},
                        {label:'دستور گروه سنی',value:band.note||'طبق گروه سنی انتخاب‌شده'}
                    ];
                    if(componentText) items.splice(3,0,{label:'مقدار اجزای فرآورده در هر نوبت',value:componentText});
                    if(band.dosesPerDay) items.push({label:'حداکثر حجم روزانه',value:formatDoseNumber(vr[1]*band.dosesPerDay)+' mL'});
                    renderDoseResult(DOM.resultWeight,'نتیجه محاسبه دوز',items);
                    return;
                }

                /* =================================================
                   لاکتولوز: محاسبه مستقیماً بر اساس mL/kg/day
                   ================================================= */

                if (
                    ind.unit ===
                    'mL/kg/day'
                ) {

                    const calculatedMlDay = weight * ind.volumeMlPerKgPerDay;
                    const totalMlDay = ind.maxDailyMl ? Math.min(calculatedMlDay, ind.maxDailyMl) : calculatedMlDay;
                    const mlPerDose =
                        totalMlDay /
                        ind.dosesPerDay;

                    const interval =
                        24 /
                        ind.dosesPerDay;

                    renderDoseResult(DOM.resultWeight,'نتیجه محاسبه دوز',[
                        {label:'وزن کودک',value:`${toFaDigits(weight)} kg`},
                        {label:'حجم کل روزانه',value:`${toFaDigits(Number(totalMlDay.toFixed(1)))} mL/day`},
                        {label:'حجم هر نوبت',value:`${formatDoseNumber(mlPerDose)} mL`,primary:true},
                        {label:'فاصله مصرف',value:`هر ${toFaDigits(interval)} ساعت`},
                        {label:'مدت اولیه',value:`${toFaDigits(ind.duration)} روز`}
                    ],(ind.maxDailyMl && calculatedMlDay > ind.maxDailyMl ? 'سقف ' + toFaDigits(ind.maxDailyMl) + ' mL در شبانه‌روز اعمال شده است.' : ''));

                    DOM.resultWeight.classList.remove(
                        'hidden'
                    );

                    return;
                }

                /* =================================================
                   رژیم خاص آزیترومایسین ۵ روزه
                   ================================================= */

                if (ind.isComplexAZI) {

                    let doseMgDay1 =
                        weight * 10;

                    let doseMgNext =
                        weight * 5;

                    if (ind.maxDailyMg) {

                        doseMgDay1 =
                            Math.min(
                                doseMgDay1,
                                ind.maxDailyMg
                            );

                        doseMgNext =
                            Math.min(
                                doseMgNext,
                                ind.maxDailyMg
                            );
                    }

                    let volDay1 =
                        doseMgDay1 /
                        strength.mgPerMl;

                    let volNext =
                        doseMgNext /
                        strength.mgPerMl;

                    renderDoseResult(DOM.resultWeight,'نتیجه محاسبه دوز',[
                        {label:'وزن کودک',value:`${toFaDigits(weight)} kg`},
                        {label:'روز اول',value:`${formatDoseNumber(volDay1)} mL • ${toFaDigits(Number(doseMgDay1.toFixed(1)))} mg`,primary:true},
                        {label:'روز دوم تا پنجم',value:`${formatDoseNumber(volNext)} mL • ${toFaDigits(Number(doseMgNext.toFixed(1)))} mg`,primary:true},
                        {label:'فاصله مصرف',value:'هر ۲۴ ساعت'},
                        {label:'الگوی درمان',value:'دوز بارگیری روز اول و سپس دوز نگهدارنده'}
                    ]);

                    DOM.resultWeight.classList.remove(
                        'hidden'
                    );

                    return;
                }

                /* موتور یکپارچه محاسبه دوز هر نوبت */
                if (currentDrugWeight.requiresAgeInput) {
                    var enteredAge = parseFloat(DOM.doseAgeInput.value);
                    if (!Number.isFinite(enteredAge) || enteredAge < 0) return showValidationMessage('سن کودک را بر حسب سال وارد کنید.');
                    const minAge = ind.minAgeYears ?? 0;
                    const maxAge = ind.maxAgeYears ?? Infinity;
                    if (enteredAge < minAge || (ind.ageUpperExclusive ? enteredAge >= maxAge : enteredAge > maxAge)) {
                        renderDoseResult(DOM.resultWeight, 'خارج از محدوده سنی رژیم', [
                            {label:'سن واردشده',value:toFaDigits(enteredAge) + ' سال'},
                            {label:'محدوده این رژیم',value:toFaDigits(minAge) + ' تا ' + (ind.ageUpperExclusive ? 'کمتر از ' : '') + (Number.isFinite(maxAge) ? toFaDigits(maxAge) : 'بدون سقف اعلام‌شده') + ' سال'},
                            {label:'دوز و حجم قابل استفاده',value:'۰؛ برای این سن دوز توصیه‌شده‌ای در این رژیم تعریف نشده است.',primary:true}
                        ], 'عدد صفر به معنی عدم توصیه این رژیم در سن واردشده است؛ از این رژیم خارج از محدوده سنی استفاده نکنید.');
                        return;
                    }
                }
                const dosesPerDay = Number(ind.dosesPerDay);
                const mgPerKgPerDay = Number(ind.mgPerKgPerDay);
                if (!Number.isFinite(dosesPerDay) || dosesPerDay <= 0) return showValidationMessage('تعداد نوبت‌های مصرف برای این رژیم تعریف نشده است.');
                if (!Number.isFinite(mgPerKgPerDay) || mgPerKgPerDay <= 0) return showValidationMessage('مبنای دوز روزانه این رژیم معتبر نیست؛ محاسبه انجام نشد.');
                const baseDailyMg = weight * mgPerKgPerDay;
                const weightDailyCap = ind.maxDailyMgPerKg ? weight * ind.maxDailyMgPerKg : Infinity;
                const ageDailyCap = enteredAge !== null && enteredAge < 2 && ind.maxDailyMgUnder2 ? ind.maxDailyMgUnder2 : (enteredAge !== null && enteredAge < 6 && ind.maxDailyMgUnder6 ? ind.maxDailyMgUnder6 : Infinity);
                const absoluteDailyCap = Math.min(ind.maxDailyMg ?? Infinity, ageDailyCap);
                let totalMgDay = Math.min(baseDailyMg, weightDailyCap, absoluteDailyCap);
                let doseMg = totalMgDay / dosesPerDay;
                const ageDoseCap = enteredAge !== null && enteredAge < 6 && ind.maxDoseMgUnder6 ? ind.maxDoseMgUnder6 : Infinity;
                const perDoseCap = Math.min(ind.maxDoseMg ?? Infinity, ageDoseCap);
                if (Number.isFinite(perDoseCap)) { doseMg = Math.min(doseMg, perDoseCap); totalMgDay = doseMg * dosesPerDay; }
                const mlPerDose = doseMg / strength.mgPerMl;
                const componentsText = componentDoseSummary(strength, [mlPerDose, mlPerDose]);
                const interval = 24 / dosesPerDay;
                const capApplied = totalMgDay < baseDailyMg || doseMg < baseDailyMg / dosesPerDay;
                const doseUnit = ind.doseUnit || 'mg';
                const perDoseBasis = Number((totalMgDay / weight / dosesPerDay).toFixed(3));
                const frequencyText = Number.isInteger(interval) ? 'هر ' + toFaDigits(interval) + ' ساعت' : toFaDigits(dosesPerDay) + ' نوبت در شبانه‌روز';
                renderDoseResult(DOM.resultWeight,'نتیجه محاسبه دوز',[
                    {label:'وزن کودک',value:toFaDigits(weight) + ' kg'},
                    {label:'مقدار ماده مؤثره در هر نوبت',value:toFaDigits(Number(doseMg.toFixed(2))) + ' ' + doseUnit},
                    {label:'حجم هر نوبت',value:formatDoseNumber(mlPerDose) + ' mL',primary:true},
                    {label:'مبنای محاسبه هر نوبت',value:toFaDigits(perDoseBasis) + ' ' + doseUnit + '/kg/dose'},
                    {label:'مقدار کل در شبانه‌روز',value:toFaDigits(Number(totalMgDay.toFixed(1))) + ' ' + doseUnit + '/day'},
                    ...(componentsText ? [{label:'مقدار اجزای فرآورده در هر نوبت',value:componentsText}] : []),
                    {label:'فاصله مصرف',value:frequencyText},
                    {label:'مدت درمان',value:ind.durationLabel || (toFaDigits(ind.duration) + ' روز')}
                ],[capApplied ? 'سقف مجاز روزانه یا هر نوبت در محاسبه اعمال شده است.' : ''].filter(Boolean).join(' '));
            });

            /* =====================================================
               Reset weight section
               ===================================================== */

            function resetWeightFields(full = true) {

                if (full) {

                    DOM.drugSelect.value = "";
                    DOM.weightInput.value = "";
                    syncWeightChips();
                    DOM.doseAgeInput.value = "";
                }

                DOM.strengthSelect.innerHTML = "";
                DOM.diseaseSelect.innerHTML = "";

                DOM.strengthWrapper.classList.add(
                    'hidden'
                );

                DOM.diseaseWrapper.classList.add(
                    'hidden'
                );

                DOM.drugNotesWrapper.classList.add(
                    'hidden'
                );

                DOM.doseInfoWrapper.classList.add(
                    'hidden'
                );

                DOM.doseAgeWrapper.classList.add(
                    'hidden'
                );

                DOM.resultWeight.classList.add(
                    'hidden'
                );

                if (full) {
                    currentDrugWeight = null;
                }
            }

            DOM.resetBtnWeight.addEventListener(
                'click',
                () => resetWeightFields(true)
            );

            /* =====================================================
               Age-based drug loading
               ===================================================== */

            function loadAgeDrugs() {

                DOM.ageDrugSelect.innerHTML =
                    '<option value="">-- دارو را انتخاب کنید --</option>';

                DRUGS_DB.ageBased.forEach(d => {

                    const opt =
                        document.createElement('option');

                    opt.value = d.id;
                    opt.textContent = displayDrugName(d.name);

                    DOM.ageDrugSelect.appendChild(opt);
                });
            }

            /* =====================================================
               Age-based drug selection
               ===================================================== */

            DOM.ageDrugSelect.addEventListener(
                'change',
                (e) => {

                    DOM.resultAge.classList.add(
                        'hidden'
                    );

                    DOM.ageStrengthSelect.innerHTML =
                        "";

                    const drugId =
                        e.target.value;

                    if (!drugId) {

                        currentDrugAge = null;

                        DOM.ageDrugNotesWrapper.classList.add(
                            'hidden'
                        );

                        DOM.ageStrengthWrapper.classList.add(
                            'hidden'
                        );

                        return;
                    }

                    currentDrugAge =
                        DRUGS_DB.ageBased.find(
                            d => d.id === drugId
                        );

                    if (!currentDrugAge) {
                        return;
                    }

                    DOM.ageDrugNotes.textContent =
                        formatUiText(currentDrugAge.notes || '');

                    DOM.ageDrugNotesWrapper.classList.remove(
                        'hidden'
                    );

                    currentDrugAge.strengths.forEach(
                        s => {

                            const opt =
                                document.createElement(
                                    'option'
                                );

                            opt.value = s.id;
                            opt.textContent =
                                formatStrengthLabel(s.label);

                            DOM.ageStrengthSelect
                                .appendChild(opt);
                        }
                    );

                    DOM.ageStrengthWrapper.classList.remove(
                        'hidden'
                    );
                }
            );

            /* =====================================================
               Age-based calculation
               ===================================================== */

            DOM.calcBtnAge.addEventListener(
                'click',
                () => {

                    const age =
                        parseFloat(
                            DOM.ageInput.value
                        );

                    const strengthId =
                        DOM.ageStrengthSelect.value;

                    if (
                        isNaN(age) ||
                        age < 0
                    ) {

                        return showValidationMessage(
                            "سن وارد شده نامعتبر است."
                        );
                    }

                    if (
                        !currentDrugAge ||
                        !strengthId
                    ) {

                        return showValidationMessage(
                            "تمامی فیلدها را تکمیل نمایید."
                        );
                    }

                    const strength =
                        currentDrugAge.strengths
                            .find(
                                s =>
                                    s.id ===
                                    strengthId
                            );

                    if (!strength || !Number.isFinite(Number(strength.mgPerMl)) || Number(strength.mgPerMl) <= 0) {
                        return showValidationMessage("غلظت فرآورده در داده‌های دارویی معتبر نیست؛ محاسبه انجام نشد.");
                    }

                    const band =
                        currentDrugAge.ageBands
                            .find(
                                b =>
                                    age >= b.minAge &&
                                    (b.ageUpperExclusive ? age < b.maxAge : age <= b.maxAge)
                            );

                    if (!band) {
                        renderDoseResult(DOM.resultAge,'خارج از محدوده سنی تعریف‌شده',[
                            {label:'سن واردشده',value:toFaDigits(age)+' سال'},
                            {label:'دوز مرجع',value:'۰ mg'},
                            {label:'حجم قابل استفاده',value:'۰ mL؛ در این سن از این رژیم استفاده نشود.',primary:true}
                        ],'این عدد صفر به معنی عدم توصیه همین رژیم در سن واردشده است؛ سن مجاز بروشور و دوز جایگزین را از رفرنس اختصاصی بررسی کنید.');
                        return;
                    }

                    if (band.contraindicated) {
                        renderDoseResult(DOM.resultAge, 'هشدار منع مصرف', [
                            {label:'سن کودک',value:toFaDigits(age)+' سال'},
                            {label:'وضعیت',value:'مصرف در این سن ممنوع است.'},
                            {label:'حجم قابل استفاده',value:'۰ mL',primary:true}
                        ], band.note || 'این رژیم در سن واردشده منع مصرف دارد.');
                        return;
                    }

                    /*
                     * جلوگیری از استفاده از یک band
                     * که فقط برای نمایش هشدار دارد
                     */
                    if (!Number.isFinite(Number(band.totalDailyMg)) || Number(band.totalDailyMg) <= 0 ||
                        !Number.isFinite(Number(band.doses)) || Number(band.doses) <= 0) {
                        renderDoseResult(DOM.resultAge,'رژیم فاقد مقدار دوز ثبت‌شده',[
                            {label:'سن واردشده',value:toFaDigits(age)+' سال'},
                            {label:'دوز مرجع',value:'۰ mg'},
                            {label:'حجم قابل استفاده',value:'۰ mL؛ تا تعیین رژیم معتبر استفاده نشود.',primary:true}
                        ],'برای این ردیف هنوز دوز عددی معتبر ثبت نشده است؛ از ساختن یا حدس‌زدن دوز خودداری کنید و مقدار را از رفرنس معتبر تکمیل کنید.');
                        return;
                    }

                    let mgPerDose =
                        band.totalDailyMg /
                        band.doses;

                    let mlPerDose =
                        mgPerDose /
                        strength.mgPerMl;

                    let formattedVol =
                        mlPerDose < 1
                            ? toFaDigits(
                                parseFloat(
                                    mlPerDose.toFixed(2)
                                )
                            )
                            : toFaDigits(
                                parseFloat(
                                    mlPerDose.toFixed(1)
                                )
                            );

                    const ageInterval=band.doses===1?'روزانه یک‌بار':`هر ${toFaDigits(24/band.doses)} ساعت`;
                    renderDoseResult(DOM.resultAge,'نتیجه محاسبه دوز',[
                        {label:'سن کودک',value:`${toFaDigits(age)} سال`},
                        {label:'مقدار ماده مؤثره در هر نوبت',value:`${toFaDigits(Number(mgPerDose.toFixed(2)))} mg`},
                        {label:'حجم هر نوبت',value:`${formatDoseNumber(mlPerDose)} mL`,primary:true},
                        {label:'فاصله مصرف',value:ageInterval},
                        {label:'دستور بالینی',value:band.note||'طبق گروه سنی انتخاب‌شده'}
                    ]);
                }
            );

            /* =====================================================
               Reset age section
               ===================================================== */

            DOM.resetBtnAge.addEventListener(
                'click',
                () => {

                    DOM.ageDrugSelect.value = "";
                    DOM.ageInput.value = "";

                    DOM.ageDrugNotesWrapper.classList.add(
                        'hidden'
                    );

                    DOM.ageStrengthWrapper.classList.add(
                        'hidden'
                    );

                    DOM.ageStrengthSelect.innerHTML =
                        "";

                    DOM.resultAge.classList.add(
                        'hidden'
                    );

                    currentDrugAge = null;
                }
            );

            /* =====================================================
               Init
               ===================================================== */

            initTheme();
            registerAppServiceWorker();
            syncWeightChips();

            loadWeightDrugs('antibiotic');

            loadAgeDrugs();
        });
    