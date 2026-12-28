import { formatUiText, formatStrengthLabel, toFaDigits, formatDoseNumber, renderDoseResult, displayDrugName, componentDoseSummary, formatDoseRange } from "../core/formatters.mjs";
export function bindAgeMode({ DOM, state, db, drugSearch, showValidationMessage }) {
 const helpers={ formatUiText, formatStrengthLabel, toFaDigits, formatDoseNumber, renderDoseResult, displayDrugName, componentDoseSummary, formatDoseRange };
 function loadAgeDrugs() {
                drugSearch.setItems(db.ageBased);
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

                        state.currentDrugAge = null;

                        DOM.ageDrugNotesWrapper.classList.add(
                            'hidden'
                        );

                        DOM.ageStrengthWrapper.classList.add(
                            'hidden'
                        );

                        return;
                    }

                    state.currentDrugAge =
                        db.ageBased.find(
                            d => d.id === drugId
                        );

                    if (!state.currentDrugAge) {
                        return;
                    }

                    DOM.ageDrugNotes.textContent =
                        helpers.formatUiText(state.currentDrugAge.notes || '');

                    DOM.ageDrugNotesWrapper.classList.remove(
                        'hidden'
                    );

                    state.currentDrugAge.strengths.forEach(
                        s => {

                            const opt =
                                document.createElement(
                                    'option'
                                );

                            opt.value = s.id;
                            opt.textContent =
                                helpers.formatStrengthLabel(s.label);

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
                        !state.currentDrugAge ||
                        !strengthId
                    ) {

                        return showValidationMessage(
                            "تمامی فیلدها را تکمیل نمایید."
                        );
                    }

                    const strength =
                        state.currentDrugAge.strengths
                            .find(
                                s =>
                                    s.id ===
                                    strengthId
                            );

                    if (!strength || !Number.isFinite(Number(strength.mgPerMl)) || Number(strength.mgPerMl) <= 0) {
                        return showValidationMessage("غلظت فرآورده در داده‌های دارویی معتبر نیست؛ محاسبه انجام نشد.");
                    }

                    const band =
                        state.currentDrugAge.ageBands
                            .find(
                                b =>
                                    age >= b.minAge &&
                                    (b.ageUpperExclusive ? age < b.maxAge : age <= b.maxAge)
                            );

                    if (!band) {
                        helpers.renderDoseResult(DOM.resultAge,'خارج از محدوده سنی تعریف‌شده',[
                            {label:'سن واردشده',value:helpers.toFaDigits(age)+' سال'},
                            {label:'دوز مرجع',value:'۰ mg'},
                            {label:'حجم قابل استفاده',value:'۰ mL؛ در این سن از این رژیم استفاده نشود.',primary:true}
                        ],'این عدد صفر به معنی عدم توصیه همین رژیم در سن واردشده است؛ سن مجاز بروشور و دوز جایگزین را از رفرنس اختصاصی بررسی کنید.');
                        return;
                    }

                    if (band.contraindicated) {
                        helpers.renderDoseResult(DOM.resultAge, 'هشدار منع مصرف', [
                            {label:'سن کودک',value:helpers.toFaDigits(age)+' سال'},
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
                        helpers.renderDoseResult(DOM.resultAge,'رژیم فاقد مقدار دوز ثبت‌شده',[
                            {label:'سن واردشده',value:helpers.toFaDigits(age)+' سال'},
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
                            ? helpers.toFaDigits(
                                parseFloat(
                                    mlPerDose.toFixed(2)
                                )
                            )
                            : helpers.toFaDigits(
                                parseFloat(
                                    mlPerDose.toFixed(1)
                                )
                            );

                    const ageInterval=band.doses===1?'روزانه یک‌بار':`هر ${helpers.toFaDigits(24/band.doses)} ساعت`;
                    helpers.renderDoseResult(DOM.resultAge,'نتیجه محاسبه دوز',[
                        {label:'سن کودک',value:`${helpers.toFaDigits(age)} سال`},
                        {label:'مقدار ماده مؤثره در هر نوبت',value:`${helpers.toFaDigits(Number(mgPerDose.toFixed(2)))} mg`},
                        {label:'حجم هر نوبت',value:`${helpers.formatDoseNumber(mlPerDose)} mL`,primary:true},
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

                    state.currentDrugAge = null;
                }
            );
 return { loadAgeDrugs };
}
