export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sakkyokuka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sakkyokuka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sakkyokukastudio" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSakkyokuka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sakkyokuka Studio Ledger" as const;
export const ONTOLOGY_SUMMARY = "Business-layer ontology for a composer studio that tracks works, rights holdings, deliveries, and commission matching against the craft-layer judgment engine." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sakkyokuka-studio-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SakkyokukaWork": "workId",
  "SakkyokukaRightsHolding": "holdingId",
  "SakkyokukaDelivery": "deliveryId",
  "SakkyokukaCommission": "commissionId",
  "SakkyokukaStudioSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-work": {
    "objectType": "SakkyokukaWork",
    "primaryKey": "workId"
  },
  "grant-rights-holding": {
    "objectType": "SakkyokukaRightsHolding",
    "primaryKey": "holdingId"
  },
  "record-delivery": {
    "objectType": "SakkyokukaDelivery",
    "primaryKey": "deliveryId"
  },
  "match-commission-to-work": {
    "objectType": "SakkyokukaCommission",
    "primaryKey": "commissionId"
  },
  "log-studio-session": {
    "objectType": "SakkyokukaStudioSession",
    "primaryKey": "sessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
