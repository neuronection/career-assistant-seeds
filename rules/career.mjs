// Bounded adapter: it must load from both the canonical tree
// (contracts/seed-repo/rules/) and a vendored repository (rules/), so it does
// not import the core. The codes below are the closed family vocabulary.
const CODES = Object.freeze({
  FORBIDDEN_IF: "FORBIDDEN_IF",
  KEY_ENUM: "KEY_ENUM",
  KEY_PATTERN: "KEY_PATTERN",
  KEY_RANGE: "KEY_RANGE",
  KEY_TYPE: "KEY_TYPE",
  OBJECT_ARRAY: "OBJECT_ARRAY",
  REQUIRED_IF: "REQUIRED_IF",
});
const finding = (code, path, message) => ({ code, path: path || "", message });

const COUNTRY = /^[A-Z]{2}$/;
const REGION = /^[A-Z][A-Z0-9_-]{1,31}$/;
const LANGUAGE = /^[a-z]{2}$/;
const KEBAB = /^[a-z][a-z0-9-]{1,63}$/;
const WORK_MODES = new Set(["remote", "hybrid", "onsite"]);

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

function checkStringList(value, path, key, options, findings) {
  const { pattern, allowed, unique = true } = options;
  if (!Array.isArray(value)) {
    findings.push(finding(CODES.KEY_TYPE, path, `${key} must be an array`));
    return;
  }
  const seen = new Set();
  for (const entry of value) {
    if (typeof entry !== "string" || (pattern && !pattern.test(entry)) || (allowed && !allowed.has(entry))) {
      findings.push(finding(CODES.KEY_PATTERN, path, `${key} has an invalid entry`));
      continue;
    }
    if (unique && seen.has(entry)) {
      findings.push(finding(CODES.KEY_PATTERN, path, `${key} has a duplicate entry`));
    }
    seen.add(entry);
  }
}

function checkLocale(item, format, path, findings) {
  const countries = item.countries;
  const regions = item.regions;
  if (countries !== undefined) {
    checkStringList(countries, path, "countries", { pattern: COUNTRY }, findings);
  }
  if (regions !== undefined) {
    checkStringList(regions, path, "regions", { pattern: REGION }, findings);
  }
  if (item.languages !== undefined) {
    checkStringList(item.languages, path, "languages", { pattern: LANGUAGE }, findings);
  }
  if (format === "ats_presets" && item.work_modes !== undefined) {
    checkStringList(item.work_modes, path, "work_modes", { allowed: WORK_MODES }, findings);
  }
  if (
    format === "ats_presets" &&
    typeof item.country === "string" &&
    Array.isArray(countries) &&
    countries.length > 0 &&
    !countries.includes(item.country)
  ) {
    findings.push(finding(CODES.KEY_PATTERN, path, "countries must include country"));
  }
  if (item.worldwide === true) {
    const hasCountries = Array.isArray(countries) && countries.length > 0;
    const hasRegions = Array.isArray(regions) && regions.length > 0;
    if (hasCountries || hasRegions) {
      findings.push(finding(CODES.FORBIDDEN_IF, path, "worldwide forbids countries and regions"));
    }
    if (item.category !== undefined && item.category !== "remote") {
      findings.push(finding(CODES.KEY_ENUM, path, 'worldwide is only valid with category "remote"'));
    }
  }
  if (
    format === "ats_presets" &&
    item.category === "ats" &&
    !item.country &&
    !(Array.isArray(countries) && countries.length > 0)
  ) {
    findings.push(finding(CODES.REQUIRED_IF, path, 'category "ats" requires country or countries'));
  }
}

function checkQuestion(item, path, findings) {
  if (Array.isArray(item.options)) {
    const ids = new Set();
    item.options.forEach((option, index) => {
      if (!isObject(option)) return;
      const at = `${path}/options[${index}]`;
      if (typeof option.id === "string") {
        if (ids.has(option.id)) {
          findings.push(finding(CODES.OBJECT_ARRAY, at, `duplicate option id '${option.id}'`));
        }
        ids.add(option.id);
      }
      if (option.scores === undefined) return;
      if (!isObject(option.scores)) {
        findings.push(finding(CODES.KEY_TYPE, at, "scores must be an object"));
        return;
      }
      const interestKeys = option.scores.interest_keys;
      if (interestKeys === undefined) return;
      if (!Array.isArray(interestKeys)) {
        findings.push(finding(CODES.KEY_TYPE, at, "scores.interest_keys must be an array"));
        return;
      }
      if (interestKeys.length > 10) {
        findings.push(finding(CODES.KEY_RANGE, at, "scores.interest_keys has more than 10 entries"));
      }
      for (const key of interestKeys) {
        if (typeof key !== "string" || !KEBAB.test(key)) {
          findings.push(finding(CODES.KEY_PATTERN, at, "scores.interest_keys has an invalid key"));
        }
      }
    });
  }
  if (item.time_split !== undefined && item.time_split !== null && !isObject(item.time_split)) {
    findings.push(finding(CODES.KEY_TYPE, path, "time_split must be an object or null"));
  }
}

function checkContentArray(item, path, key, findings) {
  if (isObject(item.content) && item.content[key] !== undefined && !Array.isArray(item.content[key])) {
    findings.push(finding(CODES.KEY_TYPE, path, `content.${key} must be an array`));
  }
}

export function checkPack({ item, format, path }) {
  const findings = [];
  if (format === "ats_presets" || format === "endpoint_descriptors") {
    checkLocale(item, format, path, findings);
  }
  if (format === "job_types" && item.interests !== undefined) {
    checkStringList(item.interests, path, "interests", { pattern: KEBAB, unique: false }, findings);
  }
  if (format === "assessment_questions") {
    checkQuestion(item, path, findings);
    if (item.audience_stages !== undefined) {
      checkStringList(item.audience_stages, path, "audience_stages", {}, findings);
    }
  }
  if (format === "assessment_templates") {
    checkContentArray(item, path, "phases", findings);
    if (item.audience_stages !== undefined) {
      checkStringList(item.audience_stages, path, "audience_stages", {}, findings);
    }
  }
  if (format === "cv_templates") {
    checkContentArray(item, path, "blocks", findings);
  }
  if (format === "metric_dimensions") {
    for (const key of ["sources", "consumers"]) {
      if (item[key] !== undefined) checkStringList(item[key], path, key, {}, findings);
    }
  }
  if (format === "job_relations" && typeof item.from === "string" && item.from === item.to) {
    findings.push(finding(CODES.KEY_PATTERN, path, "relation must not be a self-loop"));
  }
  return findings;
}
