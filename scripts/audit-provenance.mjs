import { SAPHIRA_DRUGS_DB } from "../assets/js/data/drug-data.mjs";

const records = [];
for (const [category, drugs] of Object.entries(SAPHIRA_DRUGS_DB.weightBased)) {
    for (const drug of drugs) {
        for (const indication of drug.indications || []) {
            records.push({ category, drug, indication });
        }
    }
}
for (const drug of SAPHIRA_DRUGS_DB.ageBased) {
    for (const indication of drug.indications || []) {
        records.push({ category: "ageBased", drug, indication });
    }
}

const requiredFields = ["sourceTitle", "sourceUrl", "sourceVersionOrDate", "reviewedAt", "reviewer"];
const missing = records.filter(({ indication }) =>
    !indication.evidence ||
    requiredFields.some(field => !indication.evidence[field])
);

console.log(`PROVENANCE AUDIT: ${records.length} indication records; ${records.length - missing.length} with complete structured evidence; ${missing.length} missing one or more required evidence fields.`);
if (missing.length) {
    console.log("Records needing source review:");
    for (const { category, drug, indication } of missing) {
        console.log(`- [${category}] ${drug.id} / ${indication.id}: ${drug.name} — ${indication.name}`);
    }
}
