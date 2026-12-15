import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sakkyokuka under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSakkyokukaWork = defineObject({
  apiName: "SakkyokukaWork",
  displayName: "Sakkyokuka Work",
  pluralDisplayName: "Sakkyokuka Works",
  description: "A musical work registered in the studio ledger (works.edn), representing a composition or arrangement owned or managed by the studio.",
  primaryKeyPropertyApiName: "workId",
  titlePropertyApiName: "workId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workId: str(),
    title: str(),
    genre: str(),
    creationDate: ts(),
    durationSeconds: int(),
    isRegistered: bool(),
    commissionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakkyokukaRightsHolding = defineObject({
  apiName: "SakkyokukaRightsHolding",
  displayName: "Rights Holding",
  pluralDisplayName: "Rights Holdings",
  description: "A specific right the studio holds over a work, including scope, territory, and exclusivity terms.",
  primaryKeyPropertyApiName: "holdingId",
  titlePropertyApiName: "holdingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    holdingId: str(),
    rightType: str(),
    territory: str(),
    startDate: ts(),
    endDate: ts(),
    isExclusive: bool(),
    workId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakkyokukaDelivery = defineObject({
  apiName: "SakkyokukaDelivery",
  displayName: "Delivery Record",
  pluralDisplayName: "Delivery Records",
  description: "A record of what has been delivered to whom and under what terms, forming the outbound side of the ledger.",
  primaryKeyPropertyApiName: "deliveryId",
  titlePropertyApiName: "deliveryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deliveryId: str(),
    recipientName: str(),
    deliveryDate: ts(),
    format: str(),
    licenseScope: str(),
    isConfirmed: bool(),
    workId: str(),
    holdingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakkyokukaCommission = defineObject({
  apiName: "SakkyokukaCommission",
  displayName: "Commission Order",
  pluralDisplayName: "Commission Orders",
  description: "An incoming commission request that must be matched against the studio's rights holdings and work catalog.",
  primaryKeyPropertyApiName: "commissionId",
  titlePropertyApiName: "commissionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    commissionId: str(),
    requesterName: str(),
    requestedRights: str(),
    deadline: ts(),
    budgetAmount: dbl(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakkyokukaStudioSession = defineObject({
  apiName: "SakkyokukaStudioSession",
  displayName: "Studio Session",
  pluralDisplayName: "Studio Sessions",
  description: "A working session in the studio tied to a specific work, capturing production activity and linkage to craft-layer artifacts.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    sessionDate: ts(),
    sessionType: str(),
    notes: str(),
    isCompleted: bool(),
    workId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkHasRightsHolding = defineLink({
  apiName: "workHasRightsHolding",
  one: {
    object: objSakkyokukaWork,
    metadata: {
      apiName: "rightsHoldings",
      displayName: "rightsHoldings",
      pluralDisplayName: "rightsHoldings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakkyokukaRightsHolding,
    metadata: {
      apiName: "parentWork",
      displayName: "parentWork",
      pluralDisplayName: "parentWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workId",
});

export const linkWorkHasDelivery = defineLink({
  apiName: "workHasDelivery",
  one: {
    object: objSakkyokukaWork,
    metadata: {
      apiName: "deliveries",
      displayName: "deliveries",
      pluralDisplayName: "deliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakkyokukaDelivery,
    metadata: {
      apiName: "parentWork",
      displayName: "parentWork",
      pluralDisplayName: "parentWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workId",
});

export const linkCommissionTargetsWork = defineLink({
  apiName: "commissionTargetsWork",
  one: {
    object: objSakkyokukaCommission,
    metadata: {
      apiName: "targetedWorks",
      displayName: "targetedWorks",
      pluralDisplayName: "targetedWorks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakkyokukaWork,
    metadata: {
      apiName: "sourceCommission",
      displayName: "sourceCommission",
      pluralDisplayName: "sourceCommission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "commissionId",
});

export const linkWorkHasStudioSession = defineLink({
  apiName: "workHasStudioSession",
  one: {
    object: objSakkyokukaWork,
    metadata: {
      apiName: "studioSessions",
      displayName: "studioSessions",
      pluralDisplayName: "studioSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakkyokukaStudioSession,
    metadata: {
      apiName: "parentWork",
      displayName: "parentWork",
      pluralDisplayName: "parentWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workId",
});

export const linkRightsHoldingCoversDelivery = defineLink({
  apiName: "rightsHoldingCoversDelivery",
  one: {
    object: objSakkyokukaRightsHolding,
    metadata: {
      apiName: "coveredDeliveries",
      displayName: "coveredDeliveries",
      pluralDisplayName: "coveredDeliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakkyokukaDelivery,
    metadata: {
      apiName: "sourceRightsHolding",
      displayName: "sourceRightsHolding",
      pluralDisplayName: "sourceRightsHolding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "holdingId",
});

export const actionRegisterNewWork = defineCreateObjectAction({
  objectType: objSakkyokukaWork,
  apiName: "register-new-work",
  displayName: "Register New Work",
  description: "Registers a new musical work into the studio ledger with initial metadata and rights status.",
  status: "active",
  parameterConfiguration: {
    workId: reqStr(),
    title: reqStr(),
    genre: reqStr(),
    creationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantRightsHolding = defineCreateObjectAction({
  objectType: objSakkyokukaRightsHolding,
  apiName: "grant-rights-holding",
  displayName: "Grant Rights Holding",
  description: "Records a new rights holding against an existing work, specifying scope, territory, and exclusivity.",
  status: "active",
  parameterConfiguration: {
    holdingId: reqStr(),
    rightType: reqStr(),
    territory: reqStr(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDelivery = defineCreateObjectAction({
  objectType: objSakkyokukaDelivery,
  apiName: "record-delivery",
  displayName: "Record Delivery",
  description: "Logs an outbound delivery of a work artifact to a recipient, linking it to the relevant rights holding.",
  status: "active",
  parameterConfiguration: {
    deliveryId: reqStr(),
    recipientName: reqStr(),
    deliveryDate: reqTs(),
    format: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMatchCommissionToWork = defineCreateObjectAction({
  objectType: objSakkyokukaCommission,
  apiName: "match-commission-to-work",
  displayName: "Match Commission to Work",
  description: "Attempts to match an incoming commission against available works and rights holdings, updating commission status.",
  status: "active",
  parameterConfiguration: {
    commissionId: reqStr(),
    requesterName: reqStr(),
    requestedRights: reqStr(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogStudioSession = defineCreateObjectAction({
  objectType: objSakkyokukaStudioSession,
  apiName: "log-studio-session",
  displayName: "Log Studio Session",
  description: "Records a production session against a work, capturing type, date, and completion status.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    sessionDate: reqTs(),
    sessionType: reqStr(),
    notes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
