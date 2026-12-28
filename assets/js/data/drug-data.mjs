// تجمیع داده‌ها؛ هر دسته در فایل مستقل نگهداری می‌شود.
import { antibiotic } from "./antibiotic.mjs";
import { antipyretic } from "./antipyretic.mjs";
import { respiratory } from "./respiratory.mjs";
import { gastro } from "./gastro.mjs";
import { antifungal } from "./antifungal.mjs";
import { antihistamine } from "./antihistamine.mjs";
import { injectable } from "./injectable.mjs";
import { ageBased } from "./age-based.mjs";

export const SAPHIRA_DRUGS_DB = {
  weightBased: {
    antibiotic,
    antipyretic,
    respiratory,
    gastro,
    antifungal,
    antihistamine,
    injectable,
  },
  ageBased
};

export default SAPHIRA_DRUGS_DB;
