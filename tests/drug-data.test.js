#!/usr/bin/env node
'use strict';

// Structural integrity checks only. These assertions do not establish clinical validity.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('assets/js/drug-data.js', 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { filename: 'assets/js/drug-data.js' });

const db = sandbox.window.SAPHIRA_DRUGS_DB;
assert.ok(db && typeof db === 'object', 'Medication database must be exported.');
assert.ok(db.weightBased && typeof db.weightBased === 'object', 'weightBased must be an object.');
assert.ok(Array.isArray(db.ageBased), 'ageBased must be an array.');

let drugCount = 0;
let strengthCount = 0;
let indicationCount = 0;

function validateDrug(drug, location) {
  assert.ok(drug && typeof drug === 'object', location + ': drug must be an object.');
  assert.ok(typeof drug.id === 'string' && drug.id.trim(), location + ': missing stable drug id.');
  assert.ok(typeof drug.name === 'string' && drug.name.trim(), location + ': missing drug name.');
  assert.ok(Array.isArray(drug.strengths) && drug.strengths.length > 0, location + ': strengths must be a non-empty array.');

  const strengthIds = new Set();
  for (const [index, strength] of drug.strengths.entries()) {
    const where = location + '.strengths[' + index + ']';
    assert.ok(typeof strength.id === 'string' && strength.id.trim(), where + ': missing id.');
    assert.ok(!strengthIds.has(strength.id), where + ': duplicate strength id.');
    strengthIds.add(strength.id);
    assert.ok(typeof strength.label === 'string' && strength.label.trim(), where + ': missing label.');
    assert.ok(Number.isFinite(Number(strength.mgPerMl)) && Number(strength.mgPerMl) > 0, where + ': mgPerMl must be finite and > 0.');
    if (Array.isArray(strength.components)) {
      for (const [componentIndex, component] of strength.components.entries()) {
        assert.ok(Number.isFinite(Number(component.mgPerMl)) && Number(component.mgPerMl) > 0,
          where + '.components[' + componentIndex + ']: mgPerMl must be finite and > 0.');
      }
    }
    strengthCount++;
  }

  const indications = drug.indications || [];
  assert.ok(Array.isArray(indications), location + ': indications must be an array when present.');
  const indicationIds = new Set();
  for (const [index, indication] of indications.entries()) {
    const where = location + '.indications[' + index + ']';
    assert.ok(typeof indication.id === 'string' && indication.id.trim(), where + ': missing id.');
    assert.ok(!indicationIds.has(indication.id), where + ': duplicate indication id.');
    indicationIds.add(indication.id);
    assert.ok(typeof indication.name === 'string' && indication.name.trim(), where + ': missing name.');

    if (indication.doseMin !== undefined || indication.doseMax !== undefined) {
      assert.ok(Number.isFinite(Number(indication.doseMin)) && Number(indication.doseMin) > 0, where + ': doseMin must be finite and > 0.');
      assert.ok(Number.isFinite(Number(indication.doseMax)) && Number(indication.doseMax) >= Number(indication.doseMin), where + ': doseMax must be finite and >= doseMin.');
    }
    if (indication.frequencyHours !== undefined) {
      assert.ok(Number.isFinite(Number(indication.frequencyHours)) && Number(indication.frequencyHours) >= 0, where + ': frequencyHours must be finite and >= 0.');
    }
    if (indication.dosesPerDay !== undefined) {
      assert.ok(Number.isFinite(Number(indication.dosesPerDay)) && Number(indication.dosesPerDay) > 0, where + ': dosesPerDay must be finite and > 0.');
    }
    if (indication.allowedStrengthIds !== undefined) {
      assert.ok(Array.isArray(indication.allowedStrengthIds), where + ': allowedStrengthIds must be an array.');
      for (const allowedId of indication.allowedStrengthIds) {
        assert.ok(strengthIds.has(allowedId), where + ': allowedStrengthIds references an unknown strength: ' + allowedId);
      }
    }
    if (drug.doseMode === 'perDose') {
      assert.ok(Number.isFinite(Number(indication.frequencyHours)) && Number(indication.frequencyHours) >= 0,
        where + ': perDose regimen requires an explicit frequencyHours (0 means single dose).');
    } else if (drug.doseMode === 'ageInWeight') {
      assert.ok(Array.isArray(indication.ageBands) && indication.ageBands.length > 0,
        where + ': ageInWeight regimen requires ageBands.');
    } else if (indication.unit === 'mL/kg/day') {
      assert.ok(Number.isFinite(Number(indication.volumeMlPerKgPerDay)) && Number(indication.volumeMlPerKgPerDay) > 0,
        where + ': volumeMlPerKgPerDay must be finite and > 0.');
      assert.ok(Number.isFinite(Number(indication.dosesPerDay)) && Number(indication.dosesPerDay) > 0,
        where + ': volume regimen requires dosesPerDay.');
    } else if (!indication.isComplexAZI) {
      assert.ok(Number.isFinite(Number(indication.mgPerKgPerDay)) && Number(indication.mgPerKgPerDay) > 0,
        where + ': daily-weight regimen requires mgPerKgPerDay.');
      assert.ok(Number.isFinite(Number(indication.dosesPerDay)) && Number(indication.dosesPerDay) > 0,
        where + ': daily-weight regimen requires dosesPerDay.');
    }
    if (Array.isArray(indication.ageBands)) validateAgeBands(indication.ageBands, where + '.ageBands');
    indicationCount++;
  }

  if (Array.isArray(drug.ageBands)) validateAgeBands(drug.ageBands, location + '.ageBands');
  drugCount++;
}

function validateAgeBands(bands, location) {
  for (const [index, band] of bands.entries()) {
    const where = location + '[' + index + ']';
    assert.ok(Number.isFinite(Number(band.minAge)), where + ': minAge must be finite.');
    assert.ok(Number.isFinite(Number(band.maxAge)), where + ': maxAge must be finite.');
    assert.ok(Number(band.maxAge) >= Number(band.minAge), where + ': maxAge must be >= minAge.');
  }
}

for (const [category, drugs] of Object.entries(db.weightBased)) {
  assert.ok(Array.isArray(drugs), 'weightBased.' + category + ' must be an array.');
  const ids = new Set();
  for (const [index, drug] of drugs.entries()) {
    assert.ok(!ids.has(drug.id), 'Duplicate drug id in weightBased.' + category + ': ' + drug.id);
    ids.add(drug.id);
    validateDrug(drug, 'weightBased.' + category + '[' + index + ']');
  }
}

const ageIds = new Set();
for (const [index, drug] of db.ageBased.entries()) {
  assert.ok(!ageIds.has(drug.id), 'Duplicate drug id in ageBased: ' + drug.id);
  ageIds.add(drug.id);
  validateDrug(drug, 'ageBased[' + index + ']');
}

console.log('PASS: ' + drugCount + ' drug records, ' + strengthCount + ' strengths and ' + indicationCount + ' indications passed structural checks.');
console.log('NOTE: structural consistency is not a clinical review of doses, indications or source currency.');
