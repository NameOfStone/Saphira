import assert from "node:assert/strict";
import { filterDrugs, normalizeDrugSearchText } from "../assets/js/features/drug-search.mjs";
const drugs=[
 {id:"amoxicillin",name:"Amoxicillin (آموکسی‌سیلین)"},
 {id:"azithromycin",name:"Azithromycin (آزیترومایسین)"},
 {id:"acetaminophen",name:"Acetaminophen (استامینوفن)"}
];
assert.equal(normalizeDrugSearchText("آموکسی‌سیلین"),"آموکسی سیلین");
assert.equal(filterDrugs(drugs,"AMOX").length,1);
assert.equal(filterDrugs(drugs,"استامینوفن")[0].id,"acetaminophen");
assert.equal(filterDrugs(drugs,"آزیترومایسین")[0].id,"azithromycin");
assert.equal(filterDrugs(drugs,"acetaminophen").length,1);
assert.equal(filterDrugs(drugs,"ناموجود").length,0);
assert.equal(filterDrugs(drugs,"").length,3);
assert.equal(filterDrugs(drugs,"آموکسی سیلین").length,1);
const numericDrug={id:"numeric",name:"Drug 12 (داروی ۱۲)"};
assert.equal(filterDrugs([numericDrug],"۱۲").length,1);
assert.equal(filterDrugs([numericDrug],"١٢").length,1);
console.log("PASS: Persian/Arabic character normalization, Persian and English search, multi-term filtering and empty-query full list.");
