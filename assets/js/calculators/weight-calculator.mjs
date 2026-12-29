import { componentDoseSummary, formatDoseNumber, formatUiText, renderDoseResult, toFaDigits } from "../core/formatters.mjs";
export function bindWeightCalculator({ DOM, state, helpers, showValidationMessage }) {
 const { componentDoseSummary, formatDoseNumber, formatUiText, renderDoseResult, toFaDigits } = helpers;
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

                if (!state.currentDrugWeight) {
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
                    state.currentDrugWeight.strengths
                        .find(s => s.id === strengthId);

                const ind =
                    state.currentDrugWeight.indications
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

                if (state.currentDrugWeight.doseMode === 'perDose') {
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
                if (state.currentDrugWeight.doseMode === 'ageInWeight') {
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
                if (state.currentDrugWeight.requiresAgeInput) {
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
}
