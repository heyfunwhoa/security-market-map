import type { GlossaryTerm } from "../schema";

export const appsecTerms = [
  { id: "sast", term: "Static application security testing (SAST)", categoryId: "sast", relatedTermIds: ["dast", "iast"],
    definition: "Examines source code or other code artifacts without running the application.", sourceId: "src-samm-security-testing-baseline" },
  { id: "dast", term: "Dynamic application security testing (DAST)", categoryId: "dast", relatedTermIds: ["sast", "iast"],
    definition: "Tests a running application from the outside by observing how it responds.", sourceId: "src-samm-security-testing-baseline" },
  { id: "iast", term: "Interactive application security testing (IAST)", categoryId: "iast", relatedTermIds: ["sast", "dast"],
    definition: "Instruments a running application and observes the code and data paths that tests exercise.", sourceId: "src-owasp-iast" },
  { id: "sca", term: "Software composition analysis (SCA)", categoryId: "sca", relatedTermIds: ["sbom", "vex"],
    definition: "Identifies software dependencies and checks them for known vulnerabilities.", sourceId: "src-owasp-dependency-check" },
  { id: "sbom", term: "Software bill of materials (SBOM)", categoryId: "sca", relatedTermIds: ["sca", "vex"],
    definition: "An inventory of software components and their relationships for a specific product or release.", sourceId: "src-cisa-sbom-faq" },
  { id: "vex", term: "Vulnerability Exploitability eXchange (VEX)", categoryId: "sca", relatedTermIds: ["sca", "sbom"],
    definition: "A statement from an identified author about whether a specific vulnerability affects a specific product. It can also say the status is under investigation.", sourceId: "src-cisa-vex" },
  { id: "csp", term: "Content Security Policy (CSP)", categoryId: "client-side-web-security", relatedTermIds: ["sri"],
    definition: "A browser-enforced policy that can restrict which resources a page loads and which scripts it runs.", sourceId: "src-mdn-csp" },
  { id: "sri", term: "Subresource Integrity (SRI)", categoryId: "client-side-web-security", relatedTermIds: ["csp"],
    definition: "A browser mechanism that checks a fetched resource, such as a script, against an expected cryptographic hash.", sourceId: "src-mdn-sri" },
  { id: "bola", term: "Broken Object Level Authorization (BOLA)", categoryId: "api-security", relatedTermIds: [],
    definition: "An application lets a caller access or act on a specific record without checking that the caller has permission for that record.", sourceId: "src-owasp-api1-2023" },
] as const satisfies readonly (GlossaryTerm & { sourceId: string })[];

export type AppSecTermId = (typeof appsecTerms)[number]["id"];
