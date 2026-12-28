import { bindWeightCalculator } from "../calculators/weight-calculator.mjs";
import { formatUiText, formatStrengthLabel, toFaDigits, formatDoseNumber, renderDoseResult, displayDrugName, componentDoseSummary, formatDoseRange } from "../core/formatters.mjs";
export function bindWeightMode({ DOM, state, db, drugSearch, showValidationMessage }) {
 const helpers={ formatUiText, formatStrengthLabel, toFaDigits, formatDoseNumber, renderDoseResult, displayDrugName, componentDoseSummary, formatDoseRange };
 function loadWeightDrugs(category) {
                const drugs = db.weightBased[category] || [];
                drugSearch.setItems(drugs);
                resetWeightFields(false);
                state.currentDrugWeight = null;
            }

            DOM.catBtns.forEach(btn => {

                btn.addEventListener('click', (e) => {

                    DOM.catBtns.forEach(b => {
                        b.classList.remove('active');
                        b.setAttribute('aria-pressed', 'false');
                    });

                    e.currentTarget.classList.add('active');
                    e.currentTarget.setAttribute('aria-pressed', 'true');

                    state.currentCategory =
                        e.currentTarget.dataset.cat;
                    state.lastOralCategory = state.currentCategory;

                    loadWeightDrugs(state.currentCategory);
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
                    state.currentDrugWeight = null;
                    return;
                }

                state.currentDrugWeight =
                    db
                        .weightBased[state.currentCategory]
                        .find(d => d.id === drugId);

                if (!state.currentDrugWeight) {
                    return;
                }

                DOM.drugNotes.textContent =
                    helpers.formatUiText(state.currentDrugWeight.notes || '');

                DOM.drugNotesWrapper.classList.remove('hidden');

                /*
                 * داروهایی که در بخش وزن انتخاب می‌شوند
                 * ولی برای دوز صحیح نیاز به سن دارند
                 */
                if (
                    state.currentDrugWeight.doseMode === 'ageInWeight' ||
                    state.currentDrugWeight.doseMode === 'perDose' ||
                    state.currentDrugWeight.requiresAgeInput
                ) {

                    DOM.doseAgeWrapper.classList.remove('hidden');

                } else {

                    DOM.doseAgeWrapper.classList.add('hidden');
                    DOM.doseAgeInput.value = '';
                }

                state.currentDrugWeight.strengths.forEach(s => {

                    const opt =
                        document.createElement('option');

                    opt.value = s.id;
                    opt.textContent = helpers.formatStrengthLabel(s.label);

                    DOM.strengthSelect.appendChild(opt);
                });

                DOM.strengthWrapper.classList.remove('hidden');

                DOM.diseaseSelect.innerHTML =
                    '<option value="">-- اندیکاسیون را انتخاب کنید --</option>';

                state.currentDrugWeight.indications.forEach(i => {

                    const opt =
                        document.createElement('option');

                    opt.value = i.id;
                    opt.textContent = helpers.formatUiText(i.name);

                    DOM.diseaseSelect.appendChild(opt);
                });

                if (state.currentDrugWeight.indications.length) {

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

                if (!state.currentDrugWeight) {
                    return;
                }

                const ind =
                    state.currentDrugWeight.indications
                        .find(i => i.id === indId);

                if (!ind) {
                    return;
                }

                // Restrict combination-product strengths when the selected regimen requires a specific component ratio.
                if (Array.isArray(ind.allowedStrengthIds)) {
                    const allowed = state.currentDrugWeight.strengths.filter(st => ind.allowedStrengthIds.includes(st.id));
                    DOM.strengthSelect.innerHTML = "";
                    allowed.forEach(st => {
                        const opt = document.createElement('option');
                        opt.value = st.id;
                        opt.textContent = helpers.formatStrengthLabel(st.label);
                        DOM.strengthSelect.appendChild(opt);
                    });
                    DOM.strengthWrapper.classList.toggle('hidden', allowed.length === 0);
                    if (!allowed.length) return showValidationMessage("برای این رژیم، غلظت فرآورده مناسب در دیتابیس تعریف نشده است.");
                } else if (state.currentDrugWeight.doseMode !== 'perDose') {
                    DOM.strengthSelect.innerHTML = "";
                    state.currentDrugWeight.strengths.forEach(st => {
                        const opt = document.createElement('option');
                        opt.value = st.id;
                        opt.textContent = helpers.formatStrengthLabel(st.label);
                        DOM.strengthSelect.appendChild(opt);
                    });
                    DOM.strengthWrapper.classList.remove('hidden');
                }

                if (state.currentDrugWeight.doseMode === 'perDose') {
                    const matching = state.currentDrugWeight.strengths.filter(s => s.route === ind.route);
                    DOM.strengthSelect.innerHTML = "";
                    matching.forEach(s => {
                        const opt = document.createElement('option');
                        opt.value = s.id;
                        opt.textContent = helpers.formatStrengthLabel(s.label);
                        DOM.strengthSelect.appendChild(opt);
                    });
                    DOM.strengthWrapper.classList.toggle('hidden', matching.length === 0);
                    const doseLabel = ind.doseMin === ind.doseMax ? `${ind.doseMin} mg/kg/dose` : `${ind.doseMin}–${ind.doseMax} mg/kg/dose`;
                    const routeLabel = ind.route === 'IV' ? 'انفوزیون وریدی' : ind.route === 'IM' ? 'تزریق عضلانی' : ind.route === 'IV/IM' ? 'تزریق وریدی یا عضلانی' : 'خوراکی';
                    DOM.doseInfo.textContent = helpers.formatUiText(`پایه رفرنس: ${doseLabel}؛ مسیر: ${routeLabel}؛ ${ind.frequencyLabel || (ind.frequencyHours ? "هر "+ind.frequencyHours+" ساعت" : "تک‌دوز")}؛ مدت: ${ind.duration}.${ind.maxDoseMg ? " سقف هر نوبت: "+ind.maxDoseMg+" mg." : ""}`);
                    DOM.doseInfoWrapper.classList.remove('hidden');
                    return;
                }

                /* لاکتولوز: دوز حجمی */
                if (ind.unit === 'mL/kg/day') {

                    DOM.doseInfo.textContent = helpers.formatUiText(`پایه رفرنس: ${helpers.toFaDigits(ind.volumeMlPerKgPerDay)} mL/kg/day در ${helpers.toFaDigits(ind.dosesPerDay)} دوز منقسم.`);

                    DOM.doseInfoWrapper.classList.remove('hidden');
                    return;
                }

                /* داروهای سن‌محور داخل حالت وزن */
                if (
                    state.currentDrugWeight.doseMode ===
                    'ageInWeight'
                ) {

                    DOM.doseInfo.textContent =
                        `دوز این دارو بر اساس سن تعیین می‌شود. سن کودک را وارد کنید تا دوز صحیح بر اساس گروه سنی محاسبه شود.`;

                    DOM.doseInfoWrapper.classList.remove('hidden');
                    return;
                }

                const doseUnit = ind.doseUnit || 'mg';
                const dosePerKg = Number(ind.mgPerKgPerDay) / Number(ind.dosesPerDay);
                const frequencyHours = 24 / Number(ind.dosesPerDay);
                DOM.doseInfo.textContent = helpers.formatUiText(`دوز پایه: ${helpers.toFaDigits(Number(dosePerKg.toFixed(3)))} ${doseUnit}/kg/dose؛ ${Number.isInteger(frequencyHours) ? 'هر '+helpers.toFaDigits(frequencyHours)+' ساعت' : helpers.toFaDigits(ind.dosesPerDay)+' نوبت در روز'}.`);
                DOM.doseInfoWrapper.classList.remove('hidden');
            });

            /* =====================================================
               Weight calculation
               ===================================================== */

            bindWeightCalculator({ DOM, state, helpers, showValidationMessage });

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
                    state.currentDrugWeight = null;
                }
            }

            DOM.resetBtnWeight.addEventListener(
                'click',
                () => resetWeightFields(true)
            );
 return { loadWeightDrugs, resetWeightFields };
}
