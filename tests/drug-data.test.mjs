import assert from "node:assert/strict";
import { SAPHIRA_DRUGS_DB as db } from "../assets/js/data/drug-data.mjs";

// Structural checks only; this test does not establish clinical validity.
assert.ok(db && typeof db === "object");
assert.ok(db.weightBased && typeof db.weightBased === "object");
assert.ok(Array.isArray(db.ageBased));
let drugCount=0,strengthCount=0,indicationCount=0;
function validateAgeBands(bands,where){
 for(const [i,band] of bands.entries()){
  assert.ok(Number.isFinite(Number(band.minAge)),where+"["+i+"]: minAge must be finite.");
  assert.ok(Number.isFinite(Number(band.maxAge)),where+"["+i+"]: maxAge must be finite.");
  assert.ok(Number(band.maxAge)>=Number(band.minAge),where+"["+i+"]: maxAge must be >= minAge.");
 }
}
function validateDrug(drug,where){
 assert.ok(drug&&typeof drug==="object",where+": drug must be an object.");
 assert.ok(typeof drug.id==="string"&&drug.id.trim(),where+": missing stable id.");
 assert.ok(typeof drug.name==="string"&&drug.name.trim(),where+": missing name.");
 assert.ok(Array.isArray(drug.strengths)&&drug.strengths.length>0,where+": strengths must be non-empty.");
 const strengthIds=new Set();
 for(const [i,strength] of drug.strengths.entries()){
  const at=where+".strengths["+i+"]";
  assert.ok(typeof strength.id==="string"&&strength.id.trim(),at+": missing id.");
  assert.ok(!strengthIds.has(strength.id),at+": duplicate id.");strengthIds.add(strength.id);
  assert.ok(typeof strength.label==="string"&&strength.label.trim(),at+": missing label.");
  assert.ok(Number.isFinite(Number(strength.mgPerMl))&&Number(strength.mgPerMl)>0,at+": invalid mgPerMl.");
  for(const [j,component] of (strength.components||[]).entries())
   assert.ok(Number.isFinite(Number(component.mgPerMl))&&Number(component.mgPerMl)>0,at+".components["+j+"]: invalid mgPerMl.");
  strengthCount++;
 }
 const indications=drug.indications||[];
 assert.ok(Array.isArray(indications),where+": indications must be an array.");
 const ids=new Set();
 for(const [i,ind] of indications.entries()){
  const at=where+".indications["+i+"]";
  assert.ok(typeof ind.id==="string"&&ind.id.trim(),at+": missing id.");
  assert.ok(!ids.has(ind.id),at+": duplicate id.");ids.add(ind.id);
  assert.ok(typeof ind.name==="string"&&ind.name.trim(),at+": missing name.");
  if(ind.doseMin!==undefined||ind.doseMax!==undefined){
   assert.ok(Number.isFinite(Number(ind.doseMin))&&Number(ind.doseMin)>0,at+": invalid doseMin.");
   assert.ok(Number.isFinite(Number(ind.doseMax))&&Number(ind.doseMax)>=Number(ind.doseMin),at+": invalid doseMax.");
  }
  if(ind.frequencyHours!==undefined)assert.ok(Number.isFinite(Number(ind.frequencyHours))&&Number(ind.frequencyHours)>=0,at+": invalid frequencyHours.");
  if(ind.dosesPerDay!==undefined)assert.ok(Number.isFinite(Number(ind.dosesPerDay))&&Number(ind.dosesPerDay)>0,at+": invalid dosesPerDay.");
  if(ind.allowedStrengthIds!==undefined){
   assert.ok(Array.isArray(ind.allowedStrengthIds),at+": allowedStrengthIds must be an array.");
   for(const id of ind.allowedStrengthIds)assert.ok(strengthIds.has(id),at+": unknown strength "+id);
  }
  if(drug.doseMode==="perDose")assert.ok(Number.isFinite(Number(ind.frequencyHours))&&Number(ind.frequencyHours)>=0,at+": perDose requires frequencyHours.");
  else if(drug.doseMode==="ageInWeight")assert.ok(Array.isArray(ind.ageBands)&&ind.ageBands.length>0,at+": ageInWeight requires ageBands.");
  else if(ind.unit==="mL/kg/day"){
   assert.ok(Number.isFinite(Number(ind.volumeMlPerKgPerDay))&&Number(ind.volumeMlPerKgPerDay)>0,at+": invalid volume.");
   assert.ok(Number.isFinite(Number(ind.dosesPerDay))&&Number(ind.dosesPerDay)>0,at+": volume regimen requires dosesPerDay.");
  }else if(!ind.isComplexAZI){
   assert.ok(Number.isFinite(Number(ind.mgPerKgPerDay))&&Number(ind.mgPerKgPerDay)>0,at+": invalid daily dose.");
   assert.ok(Number.isFinite(Number(ind.dosesPerDay))&&Number(ind.dosesPerDay)>0,at+": daily regimen requires dosesPerDay.");
  }
  if(Array.isArray(ind.ageBands))validateAgeBands(ind.ageBands,at+".ageBands");
  indicationCount++;
 }
 if(Array.isArray(drug.ageBands))validateAgeBands(drug.ageBands,where+".ageBands");
 drugCount++;
}
for(const [category,drugs] of Object.entries(db.weightBased)){
 assert.ok(Array.isArray(drugs),"weightBased."+category+" must be an array.");
 const ids=new Set();
 for(const [i,drug] of drugs.entries()){
  assert.ok(!ids.has(drug.id),"Duplicate drug id in "+category+": "+drug.id);ids.add(drug.id);
  validateDrug(drug,"weightBased."+category+"["+i+"]");
 }
}
const ageIds=new Set();
for(const [i,drug] of db.ageBased.entries()){
 assert.ok(!ageIds.has(drug.id),"Duplicate age-based drug id: "+drug.id);ageIds.add(drug.id);
 validateDrug(drug,"ageBased["+i+"]");
}
assert.equal(Object.keys(db.weightBased).length,7,"Unexpected medication category count.");
console.log(`PASS: ${drugCount} drug records, ${strengthCount} strengths and ${indicationCount} indications passed structural checks.`);
console.log("NOTE: structural consistency is not a clinical review of doses, indications or source currency.");
