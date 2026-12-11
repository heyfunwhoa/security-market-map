import { marketplaceListings } from "./data/marketplace-listings";
import { harbaAiVendor, harbaPipelines, harbaAiSources, harbaAiClaims } from "./data/harba-ai";
import { asvVendors, asvProducts, asvSources, asvClaims, asxVendors, asxProducts, asxSources, asxClaims } from "./data/agent-security-vendor-batch-2026-12-10";
import { apiAiControlProducts, apiAiControlSources, apiAiControlClaims } from "./data/api-ai-controls-2026-12";
import { endpointDlpEvidence } from "./data/endpoint-dlp-evidence";
import { industryProductEvidence } from "./data/industry-product-evidence";
import { industryDataControls } from "./data/industry-data-controls";
import {
  industryAiReferences,
  industrySecurity,
  industrySecurityDomains,
  industrySecurityPath,
} from "./data/industry-security";
import {
  clientSideProducts,
  clientSideEvidence,
  includeClientSideCategory,
} from "./data/client-side-web-security";
import { appsecSsdlcPath, appsecSsdlcStages } from "./data/appsec-ssdlc";
import { checkoutReleasePath } from "./data/appsec-checkout";
import {
  appsecExamplesPath,
  appsecExampleTopics,
  appsecLibraryExamples,
} from "./data/appsec-examples";
import {
  domainBuyerGuides,
  examplesForGuide,
} from "./data/domain-buyer-guides";
import { practiceReferences } from "./data/practice-references";
import { claimsForDomain } from "./domain-study";
import { productDestination } from "./product-destination";
import { z } from "zod";
import { identityProblems, provenanceProblems } from "./catalog-integrity";
import { latestClaimDate } from "./as-of";
import {
  EXTRA_ALIASES,
  aliasesFromGlossary,
  searchHits as filterSearchHits,
  type AliasGroups,
  type SearchHit,
} from "./search";
import {
  AS_OF,
  capabilitySchema,
  categorySchema,
  claimSchema,
  customerStorySchema,
  distinctionSchema,
  domainSchema,
  eventSchema,
  glossaryTermSchema,
  personaSchema,
  personaProfileSchema,
  stakeholderSchema,
  segmentOverlaySchema,
  fieldNoteSchema,
  objectionSchema,
  alternativeSchema,
  buyingTriggerSchema,
  qualificationQuestionSchema,
  vendorSeatTargetingSchema,
  useCaseSeatsSchema,
  pricingSignalSchema,
  marketplaceListingSchema,
  productSchema,
  relationshipSchema,
  scenarioSchema,
  sourceSchema,
  useCaseSchema,
  vendorSchema,
  type Capability,
  type CatalogEvent,
  type Category,
  type Claim,
  type CustomerStory,
  type Distinction,
  type Domain,
  type GlossaryTerm,
  type BuyerPersona,
  type PersonaProfile,
  type Stakeholder,
  type SegmentOverlay,
  type FieldNote,
  type Objection,
  type Alternative,
  type BuyingTrigger,
  type QualificationQuestion,
  type VendorSeatTargeting,
  type UseCaseSeats,
  type PricingSignal,
  type MarketplaceListing,
  type Product,
  type Relationship,
  type Scenario,
  type Source,
  type UseCase,
  type Vendor,
} from "./schema";
import { capabilities } from "./data/capabilities";
import {
  observabilityCategories,
  observabilityClaims,
  observabilityDomainSeeds,
  observabilityProducts,
  observabilitySources,
} from "./data/observability-pilot";
import {
  aiModelsCategories,
  aiModelsClaims,
  aiModelsDomainSeeds,
  aiModelsProducts,
  aiModelsSources,
  aiModelsVendors,
} from "./data/ai-models-inference";
import { categories } from "./data/categories";
import { claims } from "./data/claims";
import {
  domainSeeds,
  ecosystemCapabilities,
  ecosystemCategories,
  ecosystemPersonas,
  ecosystemProducts,
  ecosystemRelationships,
  ecosystemUseCases,
  ecosystemVendors,
} from "./data/ecosystem";
import { distinctions, glossary, scenarios } from "./data/learn";
import {
  developerEndpointProducts,
  developerEndpointSources,
  developerEndpointClaims,
} from "./data/developer-endpoint";
import {
  emailSecurityVendors,
  emailSecurityProducts,
  emailSecuritySources,
} from "./data/email-security-candidates";
import {
  emailSecurityCapabilities,
  emailSecurityUseCases,
} from "./data/email-security-functions";
import {
  accessScenarioSources,
  issuerReferenceSources,
  workforceGuideProducts,
  workforceGuideResearch,
  workforceGuideVendors,
} from "./data/workforce-guide";
import {
  secretsManagementProducts,
  secretsManagementResearch,
  secretsManagementVendors,
} from "./data/secrets-management";
import {
  monitoringModeEvidence,
  registerProductEvidence,
  publicMonitoringVendors,
  publicMonitoringClaims,
  publicMonitoringProducts,
  publicMonitoringSources,
} from "./data/public-monitoring";
import {
  workstationEvents,
  workstationProducts,
  workstationResearch,
  workstationVendors,
} from "./data/workstation-investigation";
import {
  developerEndpointCapabilities,
  developerEndpointUseCases,
  workstationEvidenceCapabilities,
} from "./data/developer-endpoint-comparison";
import {
  agenticEndpointCapabilities,
  agenticEndpointUseCases,
} from "./data/agentic-endpoint-comparison";
import {
  ciamEvents,
  ciamPricing,
  ciamStories,
  ciamProfileSources,
  ciamWorkflowEvidence,
} from "./data/ciam-profiles";
import { ciamSsoRelationships, ciamSsoResearch } from "./data/ciam-sso";
import { ciamB2bVendors, ciamB2bProducts } from "./data/ciam-b2b";
import {
  secopsPricing,
  secopsProfileSources,
  secopsStories,
  secopsWorkflowEvidence,
} from "./data/secops-profiles";
import { events, products, vendors } from "./data/market";
import { personas } from "./data/personas";
import { personaProfiles } from "./data/persona-profiles";
import { personaSources } from "./data/persona-sources";
import { complianceFrameworkSources } from "./data/compliance-frameworks";
import { stakeholderProfiles, stakeholders } from "./data/stakeholders";
import { segmentOverlays } from "./data/company-segments";
import { fieldNotes } from "./data/field-notes";
import { objections } from "./data/objections";
import { alternatives } from "./data/alternatives";
import { buyingTriggers } from "./data/buying-triggers";
import { qualificationQuestions } from "./data/qualification-questions";
import { vendorSeatTargeting } from "./data/vendor-seat-targeting";
import { orphanCategoryOwners, useCaseSeats } from "./data/persona-connections";

const withOrphanCategories = (persona: BuyerPersona): BuyerPersona => {
  const added = Object.entries(orphanCategoryOwners)
    .filter(
      ([categoryId, owners]) =>
        owners.includes(persona.id) &&
        !persona.categoryIds.includes(categoryId),
    )
    .map(([categoryId]) => categoryId);
  return added.length
    ? { ...persona, categoryIds: [...persona.categoryIds, ...added] }
    : persona;
};
import { guideClaims, guideSources } from "./gitguardian-source-guides";
import { gitguardianEvidence } from "./data/gitguardian-profile";
import {
  customerStories,
  pricingSignals,
  relationships,
} from "./data/relationships";
import { sources } from "./data/sources";
import { useCases } from "./data/use-cases";

import {
  includeSecretsDetection,
  secretsSweepVendors,
  secretsSweepProducts,
  secretsSweepSources,
  secretsSweepClaims,
} from "./data/secrets-sweep";

import {
  expandedVendors,
  expandedProducts,
  expandedSources,
  expandedClaims,
  includeExpandedDspm,
} from "./data/analyst-expansion";
import {
  categoryFillVendors,
  categoryFillProducts,
  categoryFillSources,
  categoryFillClaims,
} from "./data/category-fill";
import {
  ciamCandidateVendors,
  ciamCandidateProducts,
  ciamCandidateSources,
  ciamCandidateClaims,
} from "./data/ciam-candidates-2026-12";
import {
  workforceCandidateVendors,
  workforceCandidateProducts,
  workforceCandidateSources,
  workforceCandidateClaims,
} from "./data/workforce-identity-candidates-2026-12";
import {
  descopeAihProducts,
  descopeAihSources,
  descopeAihClaims,
} from "./data/descope-agentic-identity-hub";
import {
  hushVendors,
  hushProducts,
  hushSources,
  hushClaims,
  hushEvents,
} from "./data/hush-security-profile";
import {
  sacrIdentityGapVendors,
  sacrIdentityGapProducts,
  sacrIdentityGapSources,
  sacrIdentityGapClaims,
  sacrIdentityGapEvents,
} from "./data/sacr-identity-gap-batch-2026-12";
import {
  sacrRemainingVendors,
  sacrRemainingProducts,
  sacrRemainingSources,
  sacrRemainingClaims,
  sacrRemainingEvents,
} from "./data/sacr-remaining-batch-2026-12";
import {
  obsIastShadowVendors,
  obsIastShadowProducts,
  obsIastShadowSources,
  obsIastShadowClaims,
  obsIastShadowEvents,
} from "./data/observability-iast-shadow-ai-batch-2026-12";
import { dealPromotionSources, dealPromotionEvents } from "./data/deal-promotions-2026-12";
import {
  mcpSecurityVendors,
  mcpSecurityProducts,
  mcpSecuritySources,
  mcpSecurityClaims,
} from "./data/mcp-security-scanners";
import {
  iamMdrNdrSources,
  iamMdrNdrClaims,
  iamMdrNdrEvents,
} from "./data/iga-mdr-ndr-enrichment-2026-12";
import {
  identityEnrichmentSources,
  identityEnrichmentClaims,
  identityEnrichmentEvents,
} from "./data/identity-profile-enrichment-2026-12";
import {
  legionVendors,
  legionProducts,
  legionSources,
  legionClaims,
  legionEvents,
} from "./data/legion-security-2026-12";
import {
  otRecoverySources,
  otRecoveryProducts,
  otRecoveryClaims,
  otRecoveryEvents,
} from "./data/ot-recovery-enrichment-2026-12";
import {
  apiSecuritySources,
  apiSecurityProducts,
  apiSecurityClaims,
  apiSecurityEvents,
} from "./data/api-security-enrichment-2026-12";
import {
  agentSecurityVendors,
  agentSecurityProducts,
  agentSecuritySources,
  agentSecurityClaims,
} from "./data/agent-security";
import {
  appsecGapVendors,
  appsecGapProducts,
  appsecGapSources,
  appsecGapClaims,
} from "./data/appsec-category-gaps";
import {
  gapBatch2Vendors,
  gapBatch2Products,
  gapBatch2Sources,
  gapBatch2Claims,
} from "./data/category-gaps-batch2";
import {
  bayGhosteyeVendors,
  bayGhosteyeProducts,
  bayGhosteyeSources,
  bayGhosteyeClaims,
  bayGhosteyeEvents,
} from "./data/bay-ghosteye";
import {
  agenticEndpointVendors,
  agenticEndpointProducts,
  agenticEndpointSources,
  agenticEndpointClaims,
  agenticEndpointSacrClaims,
  agenticEndpointCapabilityClaims,
  agenticEndpointEvents,
  agenticEndpointRelationships,
} from "./data/agentic-endpoint";
import {
  aiAgentMarketVendors,
  aiAgentMarketSources,
  aiAgentMarketClaims,
  aiAgentMarketEvents,
} from "./data/ai-agent-security-market";
import {
  aiAgentPeerProducts,
  aiAgentPeerSources,
  aiAgentPeerClaims,
  aiAgentPeerEvents,
} from "./data/ai-agent-security-peers";
import { dashVendor, dashProduct, dashClaims, dashSources, dashCustomerStory } from "./data/dash-security";
import {
  agentStartupVendors,
  agentStartupSources,
  agentStartupClaims,
  agentStartupProducts,
  agentStartupProductClaims,
} from "./data/ai-agent-security-startups-2026-12";
import {
  formalVendors,
  formalProducts,
  formalSources,
  formalClaims,
  formalProductClaims,
} from "./data/formal-2026-12";
import { anthropicClaims, anthropicProducts, anthropicVendors } from "./data/anthropic-2026-12";
import {
  agentGapVendors,
  agentGapProducts,
  agentGapSources,
  agentGapClaims,
  agentGapProductClaims,
} from "./data/ai-agent-security-gap-profiles-2026-12";
import {
  endpointDirVendors,
  endpointDirProducts,
  endpointDirSources,
  endpointDirClaims,
  endpointDirProductClaims,
} from "./data/agentic-endpoint-directory-batch-2026-12";
import { sacrSubstackSources, sacrCandidateVendors, sacrCandidateVendorSources, sacrReportVendors, sacrReportVendorSources, sacrAcquiredVendors, sacrAcquiredProducts, sacrAcquiredEvents, sacrAcquiredSources, sacrFigureCheckEvents, sacrFigureCheckSources } from "./data/sacr-substack-2026-12";
import {
  aiSocMdrVendors,
  aiSocMdrProducts,
  aiSocMdrSources,
  aiSocMdrClaims,
} from "./data/ai-soc-mdr-intake-batch-2026-12";
import {
  exposureMgmtIntakeVendors,
  exposureMgmtIntakeProducts,
  exposureMgmtIntakeSources,
  exposureMgmtIntakeClaims,
} from "./data/exposure-management-intake-2026-12-11";
import {
  gapBatchVendors,
  gapBatchProducts,
  gapBatchSources,
  gapBatchClaims,
} from "./data/appsec-ai-endpoint-gap-batch-2026-12";
import { verificationSources, verificationClaims, verificationEvents } from "./data/vendor-verification-2026-12";
import {
  codingAgentGuardrailProducts,
  codingAgentGuardrailSources,
  codingAgentGuardrailClaims,
} from "./data/coding-agent-guardrails-appsec-2026-12";
import {
  appsecProfileProducts,
  appsecProfileSources,
  appsecProfileClaims,
  appsecProfileEvents,
  appsecProfileProductClaims,
} from "./data/appsec-vendor-profiles-2026-12";
import {
  supplyChainProfileProducts,
  supplyChainProfileSources,
  supplyChainProfileClaims,
  supplyChainProfileEvents,
  supplyChainProfileProductClaims,
} from "./data/appsec-supply-chain-profiles-2026-12";
import { productSplitSources, productSplitProducts, productSplitClaims } from "./data/product-split-2026-12";
import { pricingStorySources, pricingStoryCustomerStories, pricingStorySignals } from "./data/pricing-stories-2026-12";
import {
  runtimeHumanVendors,
  runtimeHumanProducts,
  runtimeHumanSources,
  runtimeHumanClaims,
  runtimeHumanEvents,
} from "./data/agent-runtime-human-layer-profiles";
import {
  ispmWimVendors,
  ispmWimProducts,
  ispmWimSources,
  ispmWimClaims,
} from "./data/ispm-wim";
import {
  identityAnalystSources,
  identityAnalystClaims,
} from "./data/identity-analyst";
import {
  cloudCorpAnalystSources,
  cloudCorpAnalystClaims,
} from "./data/cloud-corp-analyst";
import { standardsSources, standardsClaims } from "./data/standards";
import { agentIdentityStandardsSources, agentIdentityStandardsClaims } from "./data/agent-identity-standards-2026-12";
import {
  appsecAnalystSources,
  appsecAnalystClaims,
} from "./data/appsec-analyst";
import {
  ciamAnalystVendors,
  ciamAnalystProducts,
  ciamAnalystSources,
  ciamAnalystClaims,
  ciamAnalystEvents,
} from "./data/ciam-analyst";
import {
  secopsDataAnalystSources,
  secopsDataAnalystClaims,
} from "./data/secops-data-analyst";
import { industryIdentitySources } from "./data/industry-identity";

const allCategories = [
  ...categories,
  ...ecosystemCategories,
  ...observabilityCategories,
  ...aiModelsCategories,
];

const domains = [...domainSeeds, ...observabilityDomainSeeds, ...aiModelsDomainSeeds].map((seed) => ({
  ...seed,
  categoryIds: allCategories
    .filter((category) => category.domainIds.includes(seed.id))
    .map((category) => category.id),
}));

export type Catalog = {
  asOf: string;
  domains: Domain[];
  categories: Category[];
  vendors: Vendor[];
  products: Product[];
  capabilities: Capability[];
  useCases: UseCase[];
  personas: BuyerPersona[];
  personaProfiles: PersonaProfile[];
  stakeholders: Stakeholder[];
  segmentOverlays: SegmentOverlay[];
  useCaseSeats: UseCaseSeats[];
  fieldNotes: FieldNote[];
  objections: Objection[];
  alternatives: Alternative[];
  buyingTriggers: BuyingTrigger[];
  qualificationQuestions: QualificationQuestion[];
  vendorSeatTargeting: VendorSeatTargeting[];
  sources: Source[];
  claims: Claim[];
  relationships: Relationship[];
  stories: CustomerStory[];
  pricing: PricingSignal[];
  marketplaceListings: MarketplaceListing[];
  events: CatalogEvent[];
  glossary: GlossaryTerm[];
  scenarios: Scenario[];
  distinctions: Distinction[];
};

function parseCatalog(): Catalog {
  const ciam = registerProductEvidence(ciamSsoResearch);
  const workforce = registerProductEvidence(workforceGuideResearch);
  const management = registerProductEvidence(secretsManagementResearch);
  const workstation = registerProductEvidence(workstationResearch);
  const parsedClaims = z
    .array(claimSchema)
    .parse([
      ...claims,
      ...gitguardianEvidence.claims,
      ...guideClaims,
      ...secretsSweepClaims,
      ...expandedClaims,
      ...developerEndpointClaims,
      ...categoryFillClaims,
      ...gapBatch2Claims,
      ...bayGhosteyeClaims,
      ...agenticEndpointClaims,
      ...agenticEndpointSacrClaims,
      ...agenticEndpointCapabilityClaims,
      ...runtimeHumanClaims,
      ...mcpSecurityClaims,
      ...agentSecurityClaims,
      ...iamMdrNdrClaims,
      ...identityEnrichmentClaims,
      ...legionClaims,
      ...otRecoveryClaims,
      ...apiSecurityClaims,
      ...appsecGapClaims,
      ...clientSideEvidence.claims,
      ...industryProductEvidence.claims,
      ...endpointDlpEvidence.claims,
      ...ispmWimClaims,
      ...identityAnalystClaims,
      ...publicMonitoringClaims,
      ...monitoringModeEvidence.claims,
      ...management.claims,
      ...workstation.claims,
      ...workforce.claims,
      ...ciam.claims,
      ...ciamWorkflowEvidence.claims,
      ...appsecAnalystClaims,
      ...secopsDataAnalystClaims,
      ...cloudCorpAnalystClaims,
      ...standardsClaims,
      ...agentIdentityStandardsClaims,
      ...secopsWorkflowEvidence.claims,
      ...aiAgentMarketClaims,
      ...observabilityClaims,
      ...aiAgentPeerClaims,
      ...dashClaims,
      ...agentStartupClaims,
      ...formalClaims,
      ...agentStartupProductClaims,
      ...formalProductClaims,
      ...anthropicClaims,
      ...aiModelsClaims,
      ...agentGapClaims,
      ...agentGapProductClaims,
      ...endpointDirClaims,
      ...endpointDirProductClaims,
      ...aiSocMdrClaims,
      ...exposureMgmtIntakeClaims,
      ...asvClaims,
      ...asxClaims,
      ...harbaAiClaims,
      ...gapBatchClaims,
      ...verificationClaims,
      ...codingAgentGuardrailClaims,
      ...appsecProfileClaims,
      ...appsecProfileProductClaims,
      ...supplyChainProfileClaims,
      ...supplyChainProfileProductClaims,
      ...productSplitClaims,
      ...ciamCandidateClaims,
      ...workforceCandidateClaims,
      ...descopeAihClaims,
      ...hushClaims,
      ...sacrIdentityGapClaims,
      ...sacrRemainingClaims,
      ...apiAiControlClaims,
      ...obsIastShadowClaims,
      ...ciamAnalystClaims,
    ]);
  return {
    // Generated from the data so the header matches the newest claim card. AS_OF is only a fallback.
    asOf: latestClaimDate(parsedClaims) ?? AS_OF,
    domains: z.array(domainSchema).parse(domains),
    categories: z.array(categorySchema).parse(allCategories),
    vendors: z
      .array(vendorSchema)
      .parse(
        [
          ...vendors,
          ...ecosystemVendors,
          ...secretsSweepVendors,
          ...expandedVendors,
          ...categoryFillVendors,
          ...legionVendors,
          ...gapBatch2Vendors,
          ...bayGhosteyeVendors,
          ...agenticEndpointVendors,
          ...runtimeHumanVendors,
          ...mcpSecurityVendors,
          ...agentSecurityVendors,
          ...appsecGapVendors,
          ...ispmWimVendors,
          ...publicMonitoringVendors,
          ...secretsManagementVendors,
          ...workforceGuideVendors,
          ...workstationVendors,
          ...emailSecurityVendors,
          ...aiAgentMarketVendors,
          dashVendor,
          ...agentStartupVendors,
          ...sacrCandidateVendors,
          ...sacrReportVendors,
          ...sacrAcquiredVendors,
          ...formalVendors,
          ...anthropicVendors,
          ...aiModelsVendors,
          ...agentGapVendors,
          ...endpointDirVendors,
          ...aiSocMdrVendors,
          ...exposureMgmtIntakeVendors,
          ...asvVendors,
          ...asxVendors,
          harbaAiVendor,
          ...gapBatchVendors,
          ...hushVendors,
          ...sacrIdentityGapVendors,
          ...sacrRemainingVendors,
          ...obsIastShadowVendors,
          ...ciamCandidateVendors,
          ...workforceCandidateVendors,
          ...ciamAnalystVendors,
          ...ciamB2bVendors,
        ]
          .map(includeSecretsDetection)
          .map(includeExpandedDspm)
          .map(includeClientSideCategory),
      ),
    products: z
      .array(productSchema)
      .parse([
        ...products,
        ...ecosystemProducts,
        ...secretsSweepProducts,
        ...expandedProducts,
        ...developerEndpointProducts,
        ...categoryFillProducts,
        ...legionProducts,
        ...otRecoveryProducts,
        ...apiSecurityProducts,
        ...gapBatch2Products,
        ...bayGhosteyeProducts,
        ...agenticEndpointProducts,
        ...runtimeHumanProducts,
        ...mcpSecurityProducts,
        ...agentSecurityProducts,
        ...appsecGapProducts,
        ...clientSideProducts,
        ...ispmWimProducts,
        ...publicMonitoringProducts,
        ...secretsManagementProducts,
        ...workforceGuideProducts,
        ...workstationProducts,
        ...emailSecurityProducts,
        ...observabilityProducts,
        ...aiAgentPeerProducts,
        dashProduct,
        ...agentStartupProducts,
        ...formalProducts,
        ...anthropicProducts,
        ...aiModelsProducts,
        ...agentGapProducts,
        ...endpointDirProducts,
        ...aiSocMdrProducts,
        ...exposureMgmtIntakeProducts,
        ...asvProducts,
        ...asxProducts,
        harbaPipelines,
        ...gapBatchProducts,
        ...productSplitProducts,
        ...ciamCandidateProducts,
        ...workforceCandidateProducts,
        ...descopeAihProducts,
        ...hushProducts,
        ...sacrIdentityGapProducts,
        ...sacrRemainingProducts,
        ...sacrAcquiredProducts,
        ...apiAiControlProducts,
        ...obsIastShadowProducts,
        ...ciamAnalystProducts,
        ...ciamB2bProducts,
        ...codingAgentGuardrailProducts,
        ...appsecProfileProducts,
        ...supplyChainProfileProducts,
      ]),
    capabilities: z
      .array(capabilitySchema)
      .parse([
        ...capabilities,
        ...ecosystemCapabilities,
        ...developerEndpointCapabilities,
        ...workstationEvidenceCapabilities,
        ...agenticEndpointCapabilities,
        ...emailSecurityCapabilities,
      ]),
    useCases: z
      .array(useCaseSchema)
      .parse([
        ...useCases,
        ...ecosystemUseCases,
        ...developerEndpointUseCases,
        ...agenticEndpointUseCases,
        ...emailSecurityUseCases,
      ]),
    personas: z
      .array(personaSchema)
      .parse([...personas, ...ecosystemPersonas])
      .map(withOrphanCategories),
    personaProfiles: z
      .array(personaProfileSchema)
      .parse([...personaProfiles, ...stakeholderProfiles]),
    // A typed persona with the same id replaces the stakeholder entry (e.g. legal-counsel from the
    // LimaCharlie persona work); the seat keeps its profile, which is keyed by id.
    stakeholders: z
      .array(stakeholderSchema)
      .parse(stakeholders)
      .filter(
        (stakeholder) =>
          ![...personas, ...ecosystemPersonas].some(
            (persona) => persona.id === stakeholder.id,
          ),
      ),
    segmentOverlays: z.array(segmentOverlaySchema).parse(segmentOverlays),
    useCaseSeats: z.array(useCaseSeatsSchema).parse(useCaseSeats),
    fieldNotes: z.array(fieldNoteSchema).parse(fieldNotes),
    objections: z.array(objectionSchema).parse(objections),
    alternatives: z.array(alternativeSchema).parse(alternatives),
    buyingTriggers: z.array(buyingTriggerSchema).parse(buyingTriggers),
    qualificationQuestions: z
      .array(qualificationQuestionSchema)
      .parse(qualificationQuestions),
    vendorSeatTargeting: z
      .array(vendorSeatTargetingSchema)
      .parse(vendorSeatTargeting),
    sources: z
      .array(sourceSchema)
      .parse([
        ...sources,
        ...gitguardianEvidence.sources,
        ...guideSources,
        ...secretsSweepSources,
        ...expandedSources,
        ...developerEndpointSources,
        ...personaSources,
        ...complianceFrameworkSources,
        ...categoryFillSources,
        ...gapBatch2Sources,
        ...bayGhosteyeSources,
        ...agenticEndpointSources,
        ...runtimeHumanSources,
        ...mcpSecuritySources,
        ...agentSecuritySources,
        ...iamMdrNdrSources,
        ...identityEnrichmentSources,
        ...legionSources,
        ...otRecoverySources,
        ...apiSecuritySources,
        ...appsecGapSources,
        ...clientSideEvidence.sources,
        ...industryProductEvidence.sources,
        ...endpointDlpEvidence.sources,
        ...ispmWimSources,
        ...identityAnalystSources,
        ...industryIdentitySources,
        ...publicMonitoringSources,
        ...monitoringModeEvidence.sources,
        ...management.sources,
        ...workstation.sources,
        ...workforce.sources,
        ...ciam.sources,
        ...ciamWorkflowEvidence.sources,
        ...ciamProfileSources,
        ...issuerReferenceSources,
        ...accessScenarioSources,
        ...appsecAnalystSources,
        ...secopsDataAnalystSources,
        ...cloudCorpAnalystSources,
        ...standardsSources,
        ...agentIdentityStandardsSources,
        ...emailSecuritySources,
        ...sacrSubstackSources,
        ...sacrCandidateVendorSources,
        ...sacrReportVendorSources,
        ...sacrAcquiredSources,
        ...sacrFigureCheckSources,
        ...secopsWorkflowEvidence.sources,
        ...secopsProfileSources,
        ...aiAgentMarketSources,
        ...observabilitySources,
        ...aiAgentPeerSources,
        ...dashSources,
        ...agentStartupSources,
        ...formalSources,
        ...aiModelsSources,
        ...agentGapSources,
        ...endpointDirSources,
        ...aiSocMdrSources,
        ...exposureMgmtIntakeSources,
        ...asvSources,
        ...asxSources,
        ...harbaAiSources,
        ...gapBatchSources,
        ...verificationSources,
        ...codingAgentGuardrailSources,
        ...appsecProfileSources,
        ...supplyChainProfileSources,
        ...productSplitSources,
        ...pricingStorySources,
        ...ciamCandidateSources,
        ...workforceCandidateSources,
        ...descopeAihSources,
        ...hushSources,
        ...sacrIdentityGapSources,
        ...sacrRemainingSources,
        ...apiAiControlSources,
        ...obsIastShadowSources,
        ...dealPromotionSources,
        ...ciamAnalystSources,
      ]),
    claims: parsedClaims,
    relationships: z
      .array(relationshipSchema)
      .parse([
        ...relationships,
        ...ecosystemRelationships,
        ...ciamSsoRelationships,
        ...agenticEndpointRelationships,
      ]),
    stories: z
      .array(customerStorySchema)
      .parse([...customerStories, ...ciamStories, ...secopsStories, ...pricingStoryCustomerStories, dashCustomerStory]),
    pricing: z
      .array(pricingSignalSchema)
      .parse([...pricingSignals, ...ciamPricing, ...secopsPricing, ...pricingStorySignals]),
    marketplaceListings: z.array(marketplaceListingSchema).parse(marketplaceListings),
    events: z
      .array(eventSchema)
      .parse([
        ...events,
        ...bayGhosteyeEvents,
        ...agenticEndpointEvents,
        ...verificationEvents,
        ...appsecProfileEvents,
        ...supplyChainProfileEvents,
        ...runtimeHumanEvents,
        ...ciamEvents,
        ...workstationEvents,
        ...aiAgentMarketEvents,
        ...aiAgentPeerEvents,
        ...ciamAnalystEvents,
        ...hushEvents,
        ...sacrIdentityGapEvents,
        ...sacrRemainingEvents,
        ...sacrAcquiredEvents,
        ...sacrFigureCheckEvents,
        ...obsIastShadowEvents,
        ...iamMdrNdrEvents,
        ...identityEnrichmentEvents,
        ...legionEvents,
        ...otRecoveryEvents,
        ...apiSecurityEvents,
        ...dealPromotionEvents,
      ]),
    glossary: z.array(glossaryTermSchema).parse(glossary),
    scenarios: z.array(scenarioSchema).parse(scenarios),
    distinctions: z.array(distinctionSchema).parse(distinctions),
  };
}

export function catalogProblems(catalog: Catalog): string[] {
  // Persona profiles are keyed by personaId and checked below.
  const {
    asOf: _asOf,
    personaProfiles: _personaProfiles,
    useCaseSeats: _useCaseSeats,
    fieldNotes: _fieldNotes,
    objections: _objections,
    alternatives: _alternatives,
    buyingTriggers: _buyingTriggers,
    qualificationQuestions: _qualificationQuestions,
    vendorSeatTargeting: _vendorSeatTargeting,
    ...collections
  } = catalog;
  void _asOf;
  void _personaProfiles;
  void _useCaseSeats;
  void _fieldNotes;
  void _objections;
  void _alternatives;
  void _buyingTriggers;
  void _qualificationQuestions;
  void _vendorSeatTargeting;
  const problems = [
    ...identityProblems(collections),
    ...provenanceProblems(
      catalog.sources,
      catalog.claims,
      catalog.capabilities.map((item) => item.id),
    ),
  ];
  const categoryIds = new Set(catalog.categories.map((item) => item.id));
  const domainIds = new Set(catalog.domains.map((item) => item.id));
  const vendorIds = new Set(catalog.vendors.map((item) => item.id));
  const productIds = new Set(catalog.products.map((item) => item.id));
  const capabilityIds = new Set(catalog.capabilities.map((item) => item.id));
  const useCaseIds = new Set(catalog.useCases.map((item) => item.id));
  const sourceIds = new Set(catalog.sources.map((item) => item.id));
  const claimIds = new Set(catalog.claims.map((item) => item.id));
  const slugs = new Set<string>();

  const takeSlug = (kind: string, slug: string) => {
    const key = `${kind}:${slug}`;
    if (slugs.has(key)) problems.push(`Duplicate ${kind} slug ${slug}`);
    slugs.add(key);
  };

  for (const category of catalog.categories) {
    takeSlug("category", category.slug);
    if (category.id !== category.slug)
      problems.push(`Category id/slug mismatch ${category.id}`);
    for (const adjacent of category.adjacentCategoryIds) {
      if (!categoryIds.has(adjacent))
        problems.push(`Category ${category.id} adjacent ${adjacent} missing`);
    }
    for (const domainId of category.domainIds) {
      if (!domainIds.has(domainId))
        problems.push(`Category ${category.id} domain ${domainId} missing`);
    }
  }
  // Security records keep their security-only fields. Other families (KRU-398) may omit them.
  const securityDomainIds = new Set(
    catalog.domains
      .filter((item) => item.family === "cybersecurity")
      .map((item) => item.id),
  );
  const securityCategoryIds = new Set(
    catalog.categories
      .filter((item) => item.domainIds.some((id) => securityDomainIds.has(id)))
      .map((item) => item.id),
  );
  for (const category of catalog.categories) {
    if (securityCategoryIds.has(category.id) && !category.flow)
      problems.push(`Security category ${category.id} missing flow`);
  }
  for (const record of [
    ...catalog.vendors.map((item) => ({ kind: "Vendor", item })),
    ...catalog.products.map((item) => ({ kind: "Product", item })),
  ]) {
    if (
      record.item.primaryCategoryIds.some((id) =>
        securityCategoryIds.has(id),
      ) &&
      record.item.identityScopes.length === 0
    ) {
      problems.push(
        `${record.kind} ${record.item.id} in a security category missing identityScopes`,
      );
    }
  }
  for (const domain of catalog.domains) {
    takeSlug("domain", domain.slug);
    if (domain.id !== domain.slug)
      problems.push(`Domain id/slug mismatch ${domain.id}`);
    for (const neighbor of domain.neighborIds) {
      if (!domainIds.has(neighbor))
        problems.push(`Domain ${domain.id} neighbor ${neighbor} missing`);
    }
    const members = new Set(
      catalog.categories
        .filter((category) => category.domainIds.includes(domain.id))
        .map((category) => category.id),
    );
    for (const id of members) {
      if (!domain.categoryIds.includes(id)) {
        problems.push(`Domain ${domain.id} omits category ${id}`);
      }
    }
    for (const id of domain.categoryIds) {
      if (!categoryIds.has(id))
        problems.push(`Domain ${domain.id} category ${id} missing`);
      if (!members.has(id)) {
        problems.push(
          `Domain ${domain.id} lists ${id} without a matching category.domainIds entry`,
        );
      }
    }
  }
  for (const vendor of catalog.vendors) {
    takeSlug("vendor", vendor.slug);
    if (vendor.verificationStatus !== "research_candidate") {
      problems.push(
        `Vendor ${vendor.id} is not marked as a research candidate`,
      );
    }
    for (const id of [
      ...vendor.primaryCategoryIds,
      ...vendor.adjacentCategoryIds,
    ]) {
      if (!categoryIds.has(id))
        problems.push(`Vendor ${vendor.id} category ${id} missing`);
    }
  }
  for (const product of catalog.products) {
    takeSlug("product", product.slug);
    if (!vendorIds.has(product.vendorId))
      problems.push(`Product ${product.id} vendor missing`);
    for (const id of product.useCaseIds) {
      if (!useCaseIds.has(id))
        problems.push(`Product ${product.id} use case ${id} missing`);
    }
    for (const id of [
      ...product.primaryCategoryIds,
      ...product.adjacentCategoryIds,
    ]) {
      if (!categoryIds.has(id))
        problems.push(`Product ${product.id} category ${id} missing`);
    }
  }
  for (const capability of catalog.capabilities) {
    if (!categoryIds.has(capability.categoryId)) {
      problems.push(`Capability ${capability.id} category missing`);
    }
  }
  for (const useCase of catalog.useCases) {
    takeSlug("use-case", useCase.slug);
    for (const id of useCase.capabilityIds) {
      if (!capabilityIds.has(id))
        problems.push(`Use case ${useCase.id} capability ${id} missing`);
    }
    for (const shortlist of useCase.comparisonShortlists?.options ?? []) {
      if (new Set(shortlist.productIds).size !== shortlist.productIds.length) {
        problems.push(`Use case ${useCase.id} shortlist repeats a product`);
      }
      for (const id of shortlist.productIds) {
        if (
          !catalog.products.some(
            (p) => p.id === id && p.useCaseIds.includes(useCase.id),
          )
        ) {
          problems.push(
            `Use case ${useCase.id} shortlist product ${id} is not a candidate`,
          );
        }
      }
    }
  }
  for (const source of catalog.sources) {
    if (source.canonicalUrl !== source.url) {
      problems.push(`Source ${source.id} canonical URL differs from URL`);
    }
  }
  for (const vendor of catalog.vendors) {
    for (const fact of vendor.facts ?? []) {
      if (!sourceIds.has(fact.sourceId)) problems.push(`Vendor ${vendor.id} fact "${fact.label}" source missing`);
    }
  }
  for (const claim of catalog.claims) {
    if (!sourceIds.has(claim.sourceId))
      problems.push(`Claim ${claim.id} source missing`);
    if (!claim.sourceUrl || !claim.lastCheckedAt || !claim.observedAt) {
      problems.push(`Claim ${claim.id} missing source or dates`);
    }
    const source = catalog.sources.find((item) => item.id === claim.sourceId);
    if (source && source.url !== claim.sourceUrl) {
      problems.push(`Claim ${claim.id} source URL does not match its source`);
    }
    if (
      claim.verificationStatus === "verified" &&
      claim.sourceType !== "standard"
    ) {
      problems.push(
        `Claim ${claim.id} cannot be verified from a ${claim.sourceType} source. Verified is reserved for an independent public standard. A vendor page stays vendor-published. An analyst page stays in review unless the report itself is licensed.`,
      );
    }
    if (claim.capabilityId && !capabilityIds.has(claim.capabilityId)) {
      problems.push(`Claim ${claim.id} capability missing`);
    }
    if (claim.subjectType === "product" && !productIds.has(claim.subjectId)) {
      problems.push(`Claim ${claim.id} product subject missing`);
    }
    if (claim.subjectType === "vendor" && !vendorIds.has(claim.subjectId)) {
      problems.push(`Claim ${claim.id} vendor subject missing`);
    }
    if (claim.subjectType === "category" && !categoryIds.has(claim.subjectId)) {
      problems.push(`Claim ${claim.id} category subject missing`);
    }
    for (const other of claim.conflictsWith) {
      if (!claimIds.has(other))
        problems.push(`Claim ${claim.id} conflict ${other} missing`);
      const counterpart = catalog.claims.find((item) => item.id === other);
      if (counterpart && !counterpart.conflictsWith.includes(claim.id)) {
        problems.push(
          `Conflict between ${claim.id} and ${other} is not symmetric`,
        );
      }
    }
  }
  for (const relationship of catalog.relationships) {
    if (
      !productIds.has(relationship.fromProductId) ||
      !productIds.has(relationship.toProductId)
    ) {
      problems.push(`Relationship ${relationship.id} product missing`);
    }
    if (!useCaseIds.has(relationship.useCaseId)) {
      problems.push(`Relationship ${relationship.id} has no use case`);
    }
    if (relationship.fromProductId === relationship.toProductId) {
      problems.push(`Relationship ${relationship.id} points at itself`);
    }
    if (relationship.sourceId && !sourceIds.has(relationship.sourceId)) {
      problems.push(`Relationship ${relationship.id} source missing`);
    }
  }
  for (const event of catalog.events) {
    if (!vendorIds.has(event.vendorId))
      problems.push(`Event ${event.id} vendor missing`);
    if (!sourceIds.has(event.sourceId))
      problems.push(`Event ${event.id} source missing`);
  }
  for (const price of catalog.pricing) {
    if (!productIds.has(price.productId))
      problems.push(`Price ${price.id} product missing`);
    if (!sourceIds.has(price.sourceId))
      problems.push(`Price ${price.id} source missing`);
  }
  const listingKeys = new Set<string>();
  for (const listing of catalog.marketplaceListings) {
    if (!productIds.has(listing.productId))
      problems.push(`Marketplace listing ${listing.id} product missing`);
    const key = `${listing.productId}:${listing.marketplace}`;
    if (listingKeys.has(key)) problems.push(`Marketplace listing ${listing.id} duplicates ${key}`);
    listingKeys.add(key);
  }
  for (const term of catalog.glossary) {
    if (term.categoryId && !categoryIds.has(term.categoryId)) {
      problems.push(`Glossary ${term.id} category missing`);
    }
  }
  for (const scenario of catalog.scenarios) {
    for (const step of scenario.steps) {
      if (!categoryIds.has(step.categoryId))
        problems.push(`Scenario step ${step.id} category missing`);
      if (!capabilityIds.has(step.capabilityId))
        problems.push(`Scenario step ${step.id} capability missing`);
    }
  }
  const personaIds = new Set<string>();
  for (const persona of catalog.personas) {
    if (personaIds.has(persona.id))
      problems.push(`Duplicate persona id ${persona.id}`);
    personaIds.add(persona.id);
    for (const categoryId of persona.categoryIds) {
      if (!categoryIds.has(categoryId)) {
        problems.push(`Persona ${persona.id} category ${categoryId} missing`);
      }
    }
    const seenAliases = new Set<string>();
    for (const alias of persona.aliases) {
      const key = alias.trim().toLowerCase();
      if (!key) {
        problems.push(`Persona ${persona.id} has an empty alias`);
        continue;
      }
      if (seenAliases.has(key)) {
        problems.push(`Persona ${persona.id} duplicate alias ${alias}`);
      }
      seenAliases.add(key);
    }
  }
  // Seats = security personas plus non-security stakeholders. Profiles, edges, and coverage use both.
  const seatIds = new Set<string>(personaIds);
  for (const stakeholder of catalog.stakeholders) {
    if (personaIds.has(stakeholder.id))
      problems.push(`Stakeholder ${stakeholder.id} collides with a persona id`);
    seatIds.add(stakeholder.id);
  }
  const profiledIds = new Set<string>();
  for (const profile of catalog.personaProfiles) {
    const label = `Persona profile ${profile.personaId}`;
    if (!seatIds.has(profile.personaId))
      problems.push(`${label} has no persona or stakeholder`);
    for (const [size, presence] of Object.entries(profile.bySize)) {
      for (const id of presence.coveredBy) {
        if (!seatIds.has(id))
          problems.push(`${label} ${size} coveredBy ${id} missing`);
        if (id === profile.personaId)
          problems.push(`${label} ${size} is covered by itself`);
      }
    }
    if (profiledIds.has(profile.personaId))
      problems.push(`Duplicate ${label.toLowerCase()}`);
    profiledIds.add(profile.personaId);
    if (profile.primaryDomainId && !domainIds.has(profile.primaryDomainId)) {
      problems.push(`${label} domain ${profile.primaryDomainId} missing`);
    }
    if (profile.evidence === "sourced" && profile.sourceIds.length === 0) {
      problems.push(`${label} is marked sourced without sourceIds`);
    }
    for (const pain of profile.pains) {
      if (pain.evidence === "sourced" && pain.sourceIds.length === 0)
        problems.push(
          `${label} pain "${pain.pain}" is marked sourced without sourceIds`,
        );
      for (const id of pain.sourceIds)
        if (!sourceIds.has(id))
          problems.push(`${label} pain source ${id} missing`);
      for (const id of pain.relatedCategoryIds)
        if (!categoryIds.has(id))
          problems.push(`${label} pain category ${id} missing`);
      for (const id of pain.relatedUseCaseIds)
        if (!useCaseIds.has(id))
          problems.push(`${label} pain use case ${id} missing`);
      for (const id of pain.relatedCapabilityIds)
        if (!catalog.capabilities.some((cap) => cap.id === id))
          problems.push(`${label} pain capability ${id} missing`);
    }
    for (const id of profile.sourceIds) {
      if (!sourceIds.has(id)) problems.push(`${label} source ${id} missing`);
    }
    const seenEdges = new Set<string>();
    for (const edge of profile.edges) {
      const key = `${edge.type}:${edge.toPersonaId}`;
      if (edge.toPersonaId === profile.personaId)
        problems.push(`${label} has a self edge`);
      if (!seatIds.has(edge.toPersonaId))
        problems.push(`${label} edge target ${edge.toPersonaId} missing`);
      if (seenEdges.has(key)) problems.push(`${label} duplicate edge ${key}`);
      seenEdges.add(key);
      if (edge.evidence === "sourced" && edge.sourceIds.length === 0) {
        problems.push(
          `${label} edge ${key} is marked sourced without sourceIds`,
        );
      }
      for (const id of edge.sourceIds) {
        if (!sourceIds.has(id))
          problems.push(`${label} edge ${key} source ${id} missing`);
      }
    }
  }
  for (const id of seatIds) {
    if (!profiledIds.has(id)) problems.push(`Seat ${id} has no profile`);
  }
  const linkedUseCases = new Set<string>();
  for (const link of catalog.useCaseSeats) {
    const label = `Use case seats ${link.useCaseId}`;
    if (!useCaseIds.has(link.useCaseId))
      problems.push(`${label} use case missing`);
    if (linkedUseCases.has(link.useCaseId))
      problems.push(`Duplicate ${label.toLowerCase()}`);
    linkedUseCases.add(link.useCaseId);
    for (const id of [...link.seatIds, ...link.likelyBudgetSeatIds]) {
      if (!seatIds.has(id)) problems.push(`${label} seat ${id} missing`);
    }
  }
  for (const id of useCaseIds)
    if (!linkedUseCases.has(id))
      problems.push(`Use case ${id} has no seat links`);
  for (const [categoryId, owners] of Object.entries(orphanCategoryOwners)) {
    if (!categoryIds.has(categoryId))
      problems.push(`Orphan owner category ${categoryId} missing`);
    for (const id of owners)
      if (!personaIds.has(id))
        problems.push(`Orphan owner ${id} for ${categoryId} missing`);
  }
  const seatIdSet = new Set([
    ...catalog.personas.map((item) => item.id),
    ...catalog.stakeholders.map((item) => item.id),
  ]);
  const alternativeIds = new Set<string>();
  for (const alt of catalog.alternatives) {
    if (alternativeIds.has(alt.id))
      problems.push(`Duplicate alternative ${alt.id}`);
    alternativeIds.add(alt.id);
    if (!categoryIds.has(alt.categoryId))
      problems.push(
        `Alternative ${alt.id} references missing category ${alt.categoryId}`,
      );
    if (alt.adjacentCategoryId && !categoryIds.has(alt.adjacentCategoryId))
      problems.push(
        `Alternative ${alt.id} references missing adjacent category ${alt.adjacentCategoryId}`,
      );
    if (alt.kind === "adjacent-category" && !alt.adjacentCategoryId)
      problems.push(
        `Alternative ${alt.id} is adjacent-category without adjacentCategoryId`,
      );
    if (alt.evidence === "sourced" && alt.sourceIds.length === 0)
      problems.push(`Alternative ${alt.id} is sourced without sourceIds`);
    for (const id of alt.sourceIds)
      if (!sourceIds.has(id))
        problems.push(`Alternative ${alt.id} source ${id} missing`);
  }
  const conceptIds = new Set<string>();
  const checkConcept = (
    kind: string,
    item: {
      id: string;
      seatIds: string[];
      categoryIds: string[];
      evidence: string;
      sourceIds: string[];
    },
  ) => {
    if (conceptIds.has(item.id)) problems.push(`Duplicate ${kind} ${item.id}`);
    conceptIds.add(item.id);
    for (const id of item.seatIds)
      if (!seatIdSet.has(id))
        problems.push(`${kind} ${item.id} references missing seat ${id}`);
    for (const id of item.categoryIds)
      if (!categoryIds.has(id))
        problems.push(`${kind} ${item.id} references missing category ${id}`);
    if (item.evidence === "sourced" && item.sourceIds.length === 0)
      problems.push(`${kind} ${item.id} is sourced without sourceIds`);
    for (const id of item.sourceIds)
      if (!sourceIds.has(id))
        problems.push(`${kind} ${item.id} source ${id} missing`);
  };
  for (const objection of catalog.objections) {
    checkConcept("Objection", objection);
    for (const id of objection.alternativeIds)
      if (!alternativeIds.has(id))
        problems.push(
          `Objection ${objection.id} references missing alternative ${id}`,
        );
  }
  for (const trigger of catalog.buyingTriggers) {
    checkConcept("Trigger", trigger);
    for (const id of trigger.useCaseIds)
      if (!useCaseIds.has(id))
        problems.push(
          `Trigger ${trigger.id} references missing use case ${id}`,
        );
  }
  const questionIds = new Set<string>();
  const segmentIds = new Set(
    catalog.segmentOverlays.map((overlay) => overlay.id),
  );
  for (const question of catalog.qualificationQuestions) {
    if (questionIds.has(question.id))
      problems.push(`Duplicate qualification question ${question.id}`);
    questionIds.add(question.id);
    const target = question.appliesTo;
    if (target.kind === "seat" && !seatIdSet.has(target.id))
      problems.push(
        `Qualification question ${question.id} references missing seat ${target.id}`,
      );
    if (target.kind === "segment" && !segmentIds.has(target.id))
      problems.push(
        `Qualification question ${question.id} references missing segment ${target.id}`,
      );
    for (const id of question.categoryIds)
      if (!categoryIds.has(id))
        problems.push(
          `Qualification question ${question.id} references missing category ${id}`,
        );
    if (question.evidence === "sourced" && question.sourceIds.length === 0)
      problems.push(
        `Qualification question ${question.id} is sourced without sourceIds`,
      );
    for (const id of question.sourceIds)
      if (!sourceIds.has(id))
        problems.push(
          `Qualification question ${question.id} source ${id} missing`,
        );
  }
  const targetingKeys = new Set<string>();
  for (const row of catalog.vendorSeatTargeting) {
    const key = `${row.vendorId}/${row.categoryId}`;
    if (targetingKeys.has(key))
      problems.push(`Duplicate vendor seat targeting ${key}`);
    targetingKeys.add(key);
    const vendor = catalog.vendors.find((item) => item.id === row.vendorId);
    if (!vendor)
      problems.push(`Vendor seat targeting ${key} references missing vendor`);
    else if (
      !vendor.primaryCategoryIds.includes(row.categoryId) &&
      !vendor.adjacentCategoryIds.includes(row.categoryId)
    )
      problems.push(
        `Vendor seat targeting ${key}: vendor is not mapped to that category`,
      );
    if (!categoryIds.has(row.categoryId))
      problems.push(`Vendor seat targeting ${key} references missing category`);
    for (const id of [...row.seatIds, ...row.mentionedSeatIds])
      if (!seatIdSet.has(id))
        problems.push(
          `Vendor seat targeting ${key} references missing seat ${id}`,
        );
    for (const id of row.mentionedSeatIds)
      if (row.seatIds.includes(id))
        problems.push(
          `Vendor seat targeting ${key} lists ${id} as both pitched and mentioned`,
        );
  }
  const fieldIds = new Set<string>();
  for (const note of catalog.fieldNotes) {
    if (fieldIds.has(note.id)) problems.push(`Duplicate field note ${note.id}`);
    fieldIds.add(note.id);
    if (
      !personaIds.has(note.personaId) &&
      !catalog.stakeholders.some((item) => item.id === note.personaId)
    )
      problems.push(
        `Field note ${note.id} references missing seat ${note.personaId}`,
      );
  }
  for (const profile of catalog.personaProfiles) {
    const usesFieldLabel =
      profile.evidence === "field_validated" ||
      profile.pains.some((pain) => pain.evidence === "field_validated") ||
      profile.edges.some((edge) => edge.evidence === "field_validated");
    const confirmed = catalog.fieldNotes
      .filter(
        (note) =>
          note.personaId === profile.personaId &&
          note.stance !== "challenges" &&
          note.reviewedAt,
      )
      .reduce((total, note) => total + note.conversations, 0);
    if (usesFieldLabel && confirmed < 3)
      problems.push(
        `Seat ${profile.personaId} uses field_validated without 3+ reviewed field conversations`,
      );
  }
  for (const overlay of catalog.segmentOverlays) {
    const label = `Segment ${overlay.id}`;
    if (overlay.evidence === "sourced" && overlay.sourceIds.length === 0)
      problems.push(`${label} is marked sourced without sourceIds`);
    for (const id of overlay.sourceIds)
      if (!sourceIds.has(id)) problems.push(`${label} source ${id} missing`);
    for (const id of overlay.elevatedPersonaIds)
      if (!seatIds.has(id))
        problems.push(`${label} elevated seat ${id} missing`);
    for (const seat of overlay.mandatedSeats) {
      if (seat.personaId && !seatIds.has(seat.personaId))
        problems.push(`${label} mandated seat ${seat.personaId} missing`);
      for (const id of seat.sourceIds)
        if (!sourceIds.has(id))
          problems.push(`${label} mandated seat source ${id} missing`);
    }
    const requirementIds = new Set<string>();
    for (const req of overlay.identityRequirements) {
      if (requirementIds.has(req.id))
        problems.push(`${label} duplicate identity requirement ${req.id}`);
      requirementIds.add(req.id);
      for (const id of req.categoryIds)
        if (!categoryIds.has(id))
          problems.push(
            `${label} identity requirement ${req.id} category ${id} missing`,
          );
      for (const id of req.sourceIds)
        if (!sourceIds.has(id))
          problems.push(
            `${label} identity requirement ${req.id} source ${id} missing`,
          );
    }
  }
  return problems;
}

export const catalog = parseCatalog();

const problems = catalogProblems(catalog);
if (problems.length > 0) {
  throw new Error(`Catalog integrity failed:\n${problems.join("\n")}`);
}

/** Domains in the original cybersecurity family. Security-framed pages (home tiles, domain map) use these. */
export const securityDomains: Domain[] = catalog.domains.filter(
  (item) => item.family === "cybersecurity",
);
/** Domains outside security, added one reviewed pilot at a time (KRU-398). */
export const otherFamilyDomains: Domain[] = catalog.domains.filter(
  (item) => item.family !== "cybersecurity",
);

const claimIdsIn = (domains: Domain[]) =>
  new Set(
    domains
      .flatMap((domain) =>
        claimsForDomain(
          domain.categoryIds,
          catalog.claims,
          catalog.products,
          catalog.vendors,
        ),
      )
      .map((claim) => claim.id),
  );
const securityClaimIds = claimIdsIn(securityDomains);
const otherFamilyClaimIds = claimIdsIn(otherFamilyDomains);
/**
 * Claims for security-framed pages: everything except claims that belong only to a pilot family.
 * A claim tied to both a security and a pilot domain stays; a claim tied to no domain stays.
 */
export const securityClaims: Claim[] = catalog.claims.filter(
  (claim) =>
    securityClaimIds.has(claim.id) || !otherFamilyClaimIds.has(claim.id),
);

export function domainBySlug(slug: string): Domain | undefined {
  return catalog.domains.find((item) => item.slug === slug);
}

export function categoryBySlug(slug: string): Category | undefined {
  return catalog.categories.find((item) => item.slug === slug);
}

export function vendorBySlug(slug: string): Vendor | undefined {
  return catalog.vendors.find((item) => item.slug === slug);
}

export function findUseCase(slug: string): UseCase | undefined {
  return catalog.useCases.find((item) => item.slug === slug);
}

export function productsForVendor(vendorId: string): Product[] {
  return catalog.products.filter((item) => item.vendorId === vendorId);
}

export function claimsForSubject(
  subjectType: Claim["subjectType"],
  subjectId: string,
): Claim[] {
  return catalog.claims.filter(
    (claim) =>
      claim.subjectType === subjectType && claim.subjectId === subjectId,
  );
}

export function profileForPersona(
  personaId: string,
): PersonaProfile | undefined {
  return catalog.personaProfiles.find(
    (profile) => profile.personaId === personaId,
  );
}

export function relationshipsForProduct(productId: string): Relationship[] {
  return catalog.relationships.filter(
    (relationship) =>
      relationship.fromProductId === productId ||
      relationship.toProductId === productId,
  );
}

/** Industry and regulatory identity requirements that name this category. */
export function identityRequirementsForCategory(categoryId: string) {
  return catalog.segmentOverlays.flatMap((overlay) =>
    overlay.identityRequirements
      .filter((req) => req.categoryIds.includes(categoryId))
      .map((req) => ({ overlay, req })),
  );
}

export function sourceById(id: string): Source | undefined {
  return catalog.sources.find((source) => source.id === id);
}

export function productById(id: string): Product | undefined {
  return catalog.products.find((product) => product.id === id);
}

export function vendorById(id: string): Vendor | undefined {
  return catalog.vendors.find((vendor) => vendor.id === id);
}

export type { SearchHit };

export function domainIdsForCategories(ids: readonly string[]): string[] {
  return catalog.domains
    .filter((domain) => ids.some((id) => domain.categoryIds.includes(id)))
    .map((domain) => domain.id);
}

export function searchIndex(): SearchHit[] {
  const guides: SearchHit[] = appsecLibraryExamples.map((example) => ({
    href: `${appsecExamplesPath}#${example.id}`,
    kind: "Worked example",
    title: example.decision,
    text: `${appsecExampleTopics[example.topicId].label} ${example.evidence} ${example.limitation}`,
    domainIds: ["appsec"],
  }));
  guides.push({
    href: checkoutReleasePath,
    kind: "Worked example",
    title: "Secure a checkout release",
    text: "Follow a checkout release from design to production. Technology comparisons, sample coverage, checkout scripts and browser security vendor pilot.",
    domainIds: ["appsec"],
  });
  for (const stage of appsecSsdlcStages) {
    for (const control of stage.controls) {
      guides.push({
        href: `${appsecSsdlcPath}#control-${control.exampleId}`,
        kind: "Worked example",
        title: control.problem,
        text: `SSDLC secure development crosswalk ${stage.title} ${control.practice} ${control.evidence}`,
        domainIds: ["appsec"],
      });
    }
  }
  for (const industry of industrySecurity) {
    const references = industry.references.map(
      ({ sourceId, scope }) => `${sourceById(sourceId)?.title ?? ""} ${scope}`,
    );
    guides.push({
      href: `${industrySecurityPath}#${industry.id}`,
      kind: "Reference",
      title: `${industry.name} security and AI requirements`,
      text: [
        industry.scenario,
        industry.app,
        industry.cloud,
        industry.ai,
        ...references,
      ].join(" "),
      domainIds: industrySecurityDomains,
    });
  }
  guides.push({
    href: `${industrySecurityPath}#ai-guidance`,
    kind: "Reference",
    title: "Shared AI governance guidance",
    text: industryAiReferences
      .map(
        ({ sourceId, scope }) =>
          `${sourceById(sourceId)?.title ?? ""} ${scope}`,
      )
      .join(" "),
    domainIds: industrySecurityDomains,
  });
  for (const control of industryDataControls) {
    guides.push({
      href: `${industrySecurityPath}#data-${control.id}`,
      kind: "Reference",
      title: control.name,
      text: [
        control.practice,
        control.evidence,
        ...control.references.map(({ scope }) => scope),
      ].join(" "),
      domainIds: industrySecurityDomains,
    });
  }
  const referenceDomains = new Map<string, Set<string>>();
  const claimDomains = new Map<string, string[]>();
  for (const domain of catalog.domains) {
    for (const claim of claimsForDomain(
      domain.categoryIds,
      catalog.claims,
      catalog.products,
      catalog.vendors,
    )) {
      const domains = claimDomains.get(claim.id) ?? [];
      domains.push(domain.id);
      claimDomains.set(claim.id, domains);
    }
    const guide = domainBuyerGuides[domain.id];
    if (!guide) continue;
    const base = `/domains/${domain.slug}#`;
    const domainIds = [domain.id];
    for (const group of guide.groups) {
      if (group.workflowId)
        guides.push({
          href: base + group.workflowId,
          kind: "Workflow",
          title: group.title,
          text: `${domain.name} ${domain.id} ${group.question} ${group.categoryIds.join(" ")}`,
          domainIds,
        });
    }
    const examples = examplesForGuide(guide);
    for (const example of examples) {
      const toolTerms =
        example.tools
          ?.map((tool) => `${tool.categoryId} ${tool.reason}`)
          .join(" ") ?? "";
      const technologyTerms = (example.technology ?? [])
        .map(({ termId, sample, question }) => {
          const term = catalog.glossary.find((item) => item.id === termId);
          return `${term?.term ?? ""} ${term?.definition ?? ""} ${sample} ${question}`;
        })
        .join(" ");
      guides.push({
        href: base + example.id,
        kind: "Worked example",
        title: example.title,
        text: `${domain.name} ${domain.id} ${example.question} ${example.task} ${example.owner} ${example.evidence} ${toolTerms} ${technologyTerms}`,
        domainIds,
      });
    }
    for (const link of [
      ...guide.overviewGuidance,
      ...examples.flatMap((example) => example.guidance),
    ]) {
      for (const key of [
        link.id,
        ...(link.section ? [`${link.id}-${link.section}`] : []),
      ]) {
        if (!referenceDomains.has(key)) referenceDomains.set(key, new Set());
        referenceDomains.get(key)!.add(domain.id);
      }
    }
  }
  const references = Object.entries(practiceReferences).flatMap(
    ([id, ref]): SearchHit[] => {
      const text = `${id.replaceAll("-", " ")} ${ref.kind} ${ref.edition} ${ref.scope}`;
      return [
        {
          href: `/standards#${id}`,
          kind: "Reference",
          title: ref.name,
          text,
          domainIds: [...(referenceDomains.get(id) ?? [])],
        },
        ...Object.entries(ref.sections).map(([section, label]) => ({
          href: `/standards#${id}-${section}`,
          kind: "Reference section",
          title: `${ref.name} · ${label}`,
          text,
          domainIds: [...(referenceDomains.get(`${id}-${section}`) ?? [])],
        })),
      ];
    },
  );
  return [
    {
      href: "/evidence-graph",
      kind: "Graph",
      title: "Identity, secrets, and NHI evidence graph",
      text: "Taxonomy mappings, unknown comparisons, sourced claims, and research-candidate vendors",
    },
    ...guides,
    {
      href: "/standards",
      kind: "Reference",
      title: "Standards & practices",
      text: "Compliance frameworks, security standards and industry best practices. Browse the shared reference catalog.",
      domainIds: Object.keys(domainBuyerGuides),
    },
    ...references,
    ...catalog.domains.map((item) => ({
      domainIds: [item.id],
      href: `/domains/${item.slug}`,
      kind: "Domain",
      title: item.name,
      text: `${item.charter} ${item.depth}`,
    })),
    ...catalog.categories.map((item) => ({
      href: `/categories/${item.slug}`,
      kind: "Category",
      domainIds: item.domainIds,
      title: item.name,
      text: `${item.id} ${item.definition} ${item.buyerQuestion}`,
    })),
    ...catalog.vendors.map((item) => ({
      href: `/vendors/${item.slug}`,
      kind: "Vendor",
      domainIds: domainIdsForCategories([
        ...item.primaryCategoryIds,
        ...item.adjacentCategoryIds,
      ]),
      title: item.name,
      text: `${item.positioning} ${item.formerNames.join(" ")}`,
    })),
    ...catalog.products.map((item) => ({
      href: productDestination(item, vendorById(item.vendorId)!.slug),
      kind: "Product",
      domainIds: domainIdsForCategories([
        ...item.primaryCategoryIds,
        ...item.adjacentCategoryIds,
      ]),
      title: item.name,
      text: item.positioning,
    })),
    ...catalog.useCases.map((item) => ({
      href: `/use-cases/${item.slug}`,
      kind: "Use case",
      domainIds: domainIdsForCategories(item.categoryIds),
      title: item.name,
      text: `${item.problem} ${item.buyerQuestion}`,
    })),
    ...catalog.personas.map((item) => ({
      href: `/personas/${item.id}`,
      kind: "Buyer seat",
      domainIds: domainIdsForCategories(item.categoryIds),
      title: item.name,
      text: `${item.title} ${item.caresAbout} ${item.questions.join(" ")}`,
    })),
    ...catalog.glossary.map((item) => ({
      href: `/learn#${item.id}`,
      kind: "Glossary",
      domainIds: item.categoryId
        ? domainIdsForCategories([item.categoryId])
        : [],
      title: item.term,
      text: item.definition,
    })),
    ...catalog.claims.map((item) => ({
      href: `/sources?claim=${encodeURIComponent(item.id)}`,
      kind: "Claim",
      domainIds: claimDomains.get(item.id),
      title: item.statement.slice(0, 90),
      text: item.statement,
    })),
  ];
}

/** Acronym and full-name pairs from the glossary, so "NHI" and "non-human identity" match alike. */
export function searchAliases(): AliasGroups {
  return [...aliasesFromGlossary(catalog.glossary), ...EXTRA_ALIASES];
}

export function searchHits(
  query: string,
  hits: SearchHit[] = searchIndex(),
): SearchHit[] {
  return filterSearchHits(query, hits, searchAliases());
}
