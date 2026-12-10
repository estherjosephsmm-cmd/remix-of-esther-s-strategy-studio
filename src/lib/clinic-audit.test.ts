import assert from "node:assert/strict";
import { buildClinicAuditResult, parseClinicAuditAnswers } from "./clinic-audit";

const answers = parseClinicAuditAnswers({
  service: "injectables",
  challenge: "discoverability",
  cadence: "less-than-weekly",
  signal: "education",
});

assert.notEqual(answers, null, "valid fixed choices should be accepted");
if (answers === null) throw new Error("Expected valid clinic-audit choices");

const result = buildClinicAuditResult(answers);
assert.equal(result.plan.length, 7, "the free resource should contain seven days");
assert.match(result.recommendation, /injectables and fillers/i);
assert.match(result.cadenceNote, /two feed posts/i);
assert.equal(
  parseClinicAuditAnswers({
    service: "unknown-service",
    challenge: "discoverability",
    cadence: "less-than-weekly",
    signal: "education",
  }),
  null,
  "unknown values should not produce a result",
);

console.log("Clinic audit checks passed.");