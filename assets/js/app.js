import { displayDrugName, formatUiText, formatStrengthLabel, toFaDigits, formatDoseNumber, renderDoseResult, componentDoseSummary, formatDoseRange } from "./core/formatters.mjs";
import { createDrugSearch } from "./features/drug-search.mjs";
import { bindWeightMode } from "./features/weight-mode.mjs";
import { bindAgeMode } from "./features/age-mode.mjs";
const DRUGS_DB=window.SAPHIRA_DRUGS_DB;
if(!DRUGS_DB)throw new Error("Saphira drug data failed to load.");
document.addEventListener("DOMContentLoaded",()=>{
 const DOM={
  themeSwitch:document.getElementById("themeSwitch"),themeIcon:document.getElementById("themeIcon"),
  tabWeight:document.getElementById("tabWeight"),tabAge:document.getElementById("tabAge"),tabInjectable:document.getElementById("tabInjectable"),
  weightMode:document.getElementById("weightMode"),ageMode:document.getElementById("ageMode"),catBtns:document.querySelectorAll(".cat-btn"),
  drugSelect:document.getElementById("drugSelect"),drugSearch:document.getElementById("drugSearch"),drugSearchStatus:document.getElementById("drugSearchStatus"),
  weightInput:document.getElementById("weightInput"),weightChips:document.querySelectorAll(".weight-chip"),doseAgeWrapper:document.getElementById("doseAgeWrapper"),doseAgeInput:document.getElementById("doseAgeInput"),
  strengthWrapper:document.getElementById("strengthWrapper"),strengthSelect:document.getElementById("strengthSelect"),diseaseWrapper:document.getElementById("diseaseWrapper"),diseaseSelect:document.getElementById("diseaseSelect"),
  drugNotesWrapper:document.getElementById("drugNotesWrapper"),drugNotes:document.getElementById("drugNotes"),doseInfoWrapper:document.getElementById("doseInfoWrapper"),doseInfo:document.getElementById("doseInfo"),
  calcBtnWeight:document.getElementById("calcBtnWeight"),resetBtnWeight:document.getElementById("resetBtnWeight"),resultWeight:document.getElementById("resultWeight"),
  ageDrugSelect:document.getElementById("ageDrugSelect"),ageDrugSearch:document.getElementById("ageDrugSearch"),ageDrugSearchStatus:document.getElementById("ageDrugSearchStatus"),ageInput:document.getElementById("ageInput"),
  ageDrugNotesWrapper:document.getElementById("ageDrugNotesWrapper"),ageDrugNotes:document.getElementById("ageDrugNotes"),ageStrengthWrapper:document.getElementById("ageStrengthWrapper"),ageStrengthSelect:document.getElementById("ageStrengthSelect"),
  calcBtnAge:document.getElementById("calcBtnAge"),resetBtnAge:document.getElementById("resetBtnAge"),resultAge:document.getElementById("resultAge")
 };
 const validationMessage=document.getElementById("validationMessage");
 function showValidationMessage(message){validationMessage.textContent=String(message);validationMessage.classList.remove("hidden");validationMessage.focus({preventScroll:true});validationMessage.scrollIntoView({behavior:"smooth",block:"nearest"});return false;}
 function clearValidationMessage(){validationMessage.textContent="";validationMessage.classList.add("hidden");}
 const state={currentCategory:"antibiotic",lastOralCategory:"antibiotic",currentDrugWeight:null,currentDrugAge:null};
 const helpers={formatUiText,formatStrengthLabel,toFaDigits,formatDoseNumber,renderDoseResult,displayDrugName,componentDoseSummary,formatDoseRange};
 const weightSearch=createDrugSearch({input:DOM.drugSearch,select:DOM.drugSelect,status:DOM.drugSearchStatus,getLabel:d=>displayDrugName(d.name)});
 const ageSearch=createDrugSearch({input:DOM.ageDrugSearch,select:DOM.ageDrugSelect,status:DOM.ageDrugSearchStatus,getLabel:d=>displayDrugName(d.name)});
 DOM.weightMode.addEventListener("input",clearValidationMessage);DOM.weightMode.addEventListener("change",clearValidationMessage);
 DOM.ageMode.addEventListener("input",clearValidationMessage);DOM.ageMode.addEventListener("change",clearValidationMessage);
 function syncWeightChips(){const entered=DOM.weightInput.value.trim();DOM.weightChips.forEach(chip=>{const selected=entered!==""&&Number(entered)===Number(chip.dataset.weight);chip.classList.toggle("active",selected);chip.setAttribute("aria-pressed",String(selected));});}
 DOM.weightChips.forEach(chip=>chip.addEventListener("click",()=>{DOM.weightInput.value=chip.dataset.weight;syncWeightChips();DOM.weightInput.focus();DOM.resultWeight.classList.add("hidden");}));
 DOM.weightInput.addEventListener("input",()=>{syncWeightChips();DOM.resultWeight.classList.add("hidden");});
 function registerAppServiceWorker(){if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("./sw.js").catch(()=>{});}
 function initTheme(){
  let theme="light";try{theme=localStorage.getItem("theme")||"light";}catch(error){}
  document.body.setAttribute("data-theme",theme);DOM.themeSwitch.checked=theme==="dark";DOM.themeIcon.textContent=theme==="dark"?"🌙":"☀️";
  DOM.themeSwitch.addEventListener("change",event=>{const next=event.target.checked?"dark":"light";document.body.setAttribute("data-theme",next);DOM.themeIcon.textContent=next==="dark"?"🌙":"☀️";try{localStorage.setItem("theme",next);}catch(error){}});
 }
 function setTopTab(active){
  [DOM.tabWeight,DOM.tabAge,DOM.tabInjectable].forEach(tab=>{const selected=tab===active;tab.classList.toggle("active",selected);tab.setAttribute("aria-selected",String(selected));});
  DOM.ageMode.classList.toggle("hidden",active!==DOM.tabAge);DOM.weightMode.classList.toggle("hidden",active===DOM.tabAge);
  DOM.weightMode.setAttribute("aria-labelledby",active.id==="tabAge"?"tabWeight":active.id);
  document.getElementById("injectableWarning").classList.toggle("hidden",active!==DOM.tabInjectable);
 }
 const weightMode=bindWeightMode({DOM,state,db:DRUGS_DB,drugSearch:weightSearch,showValidationMessage,helpers});
 const ageMode=bindAgeMode({DOM,state,db:DRUGS_DB,drugSearch:ageSearch,showValidationMessage,helpers});
 DOM.tabWeight.addEventListener("click",()=>{setTopTab(DOM.tabWeight);document.getElementById("categoryTabs").classList.remove("hidden");state.currentCategory=state.lastOralCategory;weightMode.loadWeightDrugs(state.currentCategory);});
 DOM.tabAge.addEventListener("click",()=>{setTopTab(DOM.tabAge);document.getElementById("categoryTabs").classList.add("hidden");});
 DOM.tabInjectable.addEventListener("click",()=>{setTopTab(DOM.tabInjectable);document.getElementById("categoryTabs").classList.add("hidden");state.currentCategory="injectable";weightMode.loadWeightDrugs("injectable");});
 initTheme();registerAppServiceWorker();syncWeightChips();weightMode.loadWeightDrugs("antibiotic");ageMode.loadAgeDrugs();
});
