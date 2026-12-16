import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSakkyokukaWork = defineObject({
  apiName: "SakkyokukaWork",
  displayName: "Sakkyokuka Work",
  pluralDisplayName: "Sakkyokuka Works",
  description: "A registered musical work in the studio ledger, representing a composition or arrangement held by the studio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    genre: str(),
    durationSeconds: int(),
    registeredAt: ts(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakkyokukaRightsHolding = defineObject({
  apiName: "SakkyokukaRightsHolding",
  displayName: "Sakkyokuka Rights Holding",
  pluralDisplayName: "Sakkyokuka Rights Holdings",
  description: "A specific right (e.g., performance, reproduction, sync) held by the studio over a particular work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rightType: str(),
    territory: str(),
    acquiredAt: ts(),
    expiresAt: ts(),
    isExclusive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakkyokukaStudioSession = defineObject({
  apiName: "SakkyokukaStudioSession",
  displayName: "Sakkyokuka Studio Session",
  pluralDisplayName: "Sakkyokuka Studio Sessions",
  description: "A recording or production session conducted in the studio for a specific work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionDate: ts(),
    sessionType: str(),
    durationMinutes: int(),
    engineerName: str(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakkyokukaDelivery = defineObject({
  apiName: "SakkyokukaDelivery",
  displayName: "Sakkyokuka Delivery",
  pluralDisplayName: "Sakkyokuka Deliverys",
  description: "A record of a delivery made by the studio to a commissioning party for a specific work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deliveryDate: ts(),
    format: str(),
    quantity: int(),
    isConfirmed: bool(),
    notes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakkyokukaCommission = defineObject({
  apiName: "SakkyokukaCommission",
  displayName: "Sakkyokuka Commission",
  pluralDisplayName: "Sakkyokuka Commissions",
  description: "An accepted commission or order from a commissioning party for a specific work, matched against rights holdings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commissionerName: str(),
    requestedRights: str(),
    feeAmount: dbl(),
    deadline: ts(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  manyForeignKeyProperty: "entityId",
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
  manyForeignKeyProperty: "entityId",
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
  manyForeignKeyProperty: "entityId",
});

export const linkCommissionHasDelivery = defineLink({
  apiName: "commissionHasDelivery",
  one: {
    object: objSakkyokukaCommission,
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
      apiName: "sourceCommission",
      displayName: "sourceCommission",
      pluralDisplayName: "sourceCommission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudioSessionBelongsToWork = defineLink({
  apiName: "studioSessionBelongsToWork",
  one: {
    object: objSakkyokukaStudioSession,
    metadata: {
      apiName: "relatedWorks",
      displayName: "relatedWorks",
      pluralDisplayName: "relatedWorks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakkyokukaWork,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sakkyokukaCommissionLedgerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sakkyokukaCommissionLedgerGovernedRecords",
      displayName: "sakkyokukaCommissionLedgerGovernedRecords",
      pluralDisplayName: "sakkyokukaCommissionLedgerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakkyokukaWork,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sakkyokukaCommissionLedgerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sakkyokukaCommissionLedgerDomainItems",
      displayName: "sakkyokukaCommissionLedgerDomainItems",
      pluralDisplayName: "sakkyokukaCommissionLedgerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakkyokukaWork,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterNewWork = defineCreateObjectAction({
  objectType: objSakkyokukaWork,
  apiName: "register-new-work",
  displayName: "Register New Work",
  description: "Registers a new musical work into the studio ledger with title, genre, duration, and registration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    genre: reqStr(),
    durationSeconds: reqInt(),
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
  description: "Records a new rights holding (performance, sync, etc.) over a specific work with territory and exclusivity details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rightType: reqStr(),
    territory: reqStr(),
    acquiredAt: reqTs(),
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
  description: "Logs a completed studio session including session type, duration, engineer, and completion status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionDate: reqTs(),
    sessionType: reqStr(),
    durationMinutes: reqInt(),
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
  description: "Records a delivery made against a commission, capturing format, quantity, and confirmation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deliveryDate: reqTs(),
    format: reqStr(),
    quantity: reqInt(),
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
  description: "Matches an accepted commission to a specific work in the ledger and validates that required rights holdings exist.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commissionerName: reqStr(),
    requestedRights: reqStr(),
    feeAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
