import { bindAgeCalculator } from "../calculators/age-calculator.mjs";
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

            bindAgeCalculator({ DOM, state, helpers, showValidationMessage });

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
