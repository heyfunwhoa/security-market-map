type CategoryGroup = { title: string; question: string; categoryIds: string[] };
type RelatedMarket = { domainId: string; reason: string; categoryIds: string[] };

export type DomainBuyerGuide = {
  question: string;
  groups: CategoryGroup[];
  useCaseIds: string[];
  related: RelatedMarket[];
  evaluation?: { categoryId: string; question: string };
};

// These groups organize existing catalog links for readers. Product and evidence placement
// continues to come from the catalog, including primary and adjacent category relationships.
export const domainBuyerGuides: Partial<Record<string, DomainBuyerGuide>> = {
  appsec: {
    question: "Where can risk enter the software we build, ship and run?",
    groups: [
      { title: "Design securely", question: "How could someone misuse this feature, and which design decisions would reduce that risk?", categoryIds: ["threat-modeling"] },
      { title: "Find flaws and exposed secrets", question: "What can we find by reading the code, exercising a running application, or looking for exposed credentials?", categoryIds: ["sast", "dast", "iast", "secrets-detection"] },
      { title: "Secure dependencies and builds", question: "What did we import, and can we trace the release back to a trusted build?", categoryIds: ["sca", "software-supply-chain"] },
      { title: "Protect applications and APIs", question: "Which endpoints exist, and where can we detect or block abuse: at the edge or inside the application?", categoryIds: ["api-security", "waf-waap", "app-runtime"] },
      { title: "Prioritize and fix findings", question: "Which findings need attention first, and who owns the fix?", categoryIds: ["aspm"] },
    ],
    useCaseIds: ["uc-detect", "uc-finding-route", "uc-product-release"],
    related: [
      { domainId: "identity", reason: "Follow the access decision from the application to the policy or identity system.", categoryIds: ["identity-orchestration"] },
      { domainId: "ai", reason: "Explore the model interactions and tool calls an AI-enabled application introduces.", categoryIds: ["ai-application-security", "mcp-security"] },
    ],
    evaluation: { categoryId: "runtime-validated-application-security", question: "What evidence shows this finding matters in a running application?" },
  },
  identity: {
    question: "Who or what can access a system, who approved that access, and when should it end?",
    groups: [
      { title: "Authenticate people and authorize requests", question: "Who is signing in, and which actions can they take in the application?", categoryIds: ["workforce-identity", "ciam", "identity-orchestration"] },
      { title: "Govern access and privilege", question: "Which permissions are justified, who reviews them, and when should elevated access expire?", categoryIds: ["iga", "pam", "ciem"] },
      { title: "Manage workload identities and credentials", question: "Which services have credentials, where are they exposed, and can we retire or replace them?", categoryIds: ["nhi", "wim", "secrets-management", "secrets-detection"] },
      { title: "Detect identity threats", question: "How would we recognize a compromised identity or an impersonated account recovery request?", categoryIds: ["itdr", "seid"] },
      { title: "Authorize agents at runtime", question: "Whose authority does an agent use, and where can we enforce the decision?", categoryIds: ["agent-identity", "agentic-runtime"] },
    ],
    useCaseIds: ["uc-jml", "uc-jit", "uc-nhi"],
    related: [
      { domainId: "data", reason: "Follow an access grant to the sensitive data it exposes.", categoryIds: ["data-access-governance"] },
      { domainId: "secops", reason: "Follow deception signals and related identity findings into investigation.", categoryIds: ["deception"] },
      { domainId: "corporate", reason: "Explore access risks in the broader employee and SaaS estate.", categoryIds: ["sspm"] },
    ],
    evaluation: { categoryId: "adjacent-security", question: "Which team owns this finding when identity, cloud, application and data controls overlap?" },
  },
};
