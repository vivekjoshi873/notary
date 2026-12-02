export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  turnaround: string;
  examples: string[];
  iconName: "fileText" | "scale" | "stamp" | "globe" | "scroll" | "landmark";
  imageSrc: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  note: string;
}

export interface PillarItem {
  title: string;
  description: string;
}

export const PRACTICE_INFO = {
  name: "Deshmukh & Associates",
  subtitle: "Notary Public • Government of India",
  registration: "Reg. No. MH/NOT/1482 • Notaries Act, 1952",
  established: "Est. 1998",
  address: "Chamber No. 402, Heritage Chambers, Horniman Circle, Fort, Mumbai 400001",
  hours: "Monday – Saturday, 10:00 AM – 6:30 PM IST",
  phone: "+91 22 2265 4890",
  email: "chambers@deshmukhnotary.in",
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "How It Works", href: "#process" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "affidavits",
    title: "Affidavits & Sworn Oaths",
    description:
      "Drafting review, administration of oaths and affirmations, and statutory attestation for judicial, administrative, and personal declarations.",
    turnaround: "Same-day execution",
    examples: ["Name & Date of Birth", "Address & Heirship", "Gap Year & Indemnity"],
    iconName: "scroll",
    imageSrc: "/images/stamping-desk.jpg",
    imageAlt: "Notary preparing sworn affidavit documentation at wooden chamber desk",
  },
  {
    id: "poa",
    title: "Powers of Attorney",
    description:
      "Impartial identity verification and execution witnessing for General and Special Powers of Attorney, including NRI property and banking mandates.",
    turnaround: "Same-day execution",
    examples: ["General POA (GPA)", "Special POA (SPA)", "NRI Property & Banking"],
    iconName: "scale",
    imageSrc: "/images/indian-advocate.jpg",
    imageAlt: "Indian advocate and notary reviewing Power of Attorney instruments in chambers",
  },
  {
    id: "certified-copies",
    title: "Certified True Copies",
    description:
      "Comparison of original instruments against copies and affixation of official notarial certification for domestic and overseas submissions.",
    turnaround: "While you wait",
    examples: ["Passports & Identity", "Academic Transcripts", "Corporate Resolutions"],
    iconName: "stamp",
    imageSrc: "/images/legal-folders.jpg",
    imageAlt: "Organised cream archival document folders in legal dossier box",
  },
  {
    id: "apostille",
    title: "Apostille & Embassy Liaison",
    description:
      "Notarial pre-authentication required prior to State Home Department, Ministry of External Affairs (MEA) apostille, and consular legalisation.",
    turnaround: "Guided coordination",
    examples: ["Hague Apostille Prep", "Consular Attestation", "Certified Translations"],
    iconName: "globe",
    imageSrc: "/images/heritage-columns.jpg",
    imageAlt: "Indian judicial colonnade with carved State Emblem representing statutory attestation",
  },
  {
    id: "agreements",
    title: "Agreements & Conveyancing",
    description:
      "Formal notarisation of residential and commercial agreements, partnership deeds, declarations of trust, and family settlement instruments.",
    turnaround: "Appointment preferred",
    examples: ["Leave & Licence", "Partnership Deeds", "Memoranda & Declarations"],
    iconName: "fileText",
    imageSrc: "/images/document-prep.jpg",
    imageAlt: "Reviewing bound legal agreement in formal chambers",
  },
  {
    id: "commercial",
    title: "Commercial & Corporate Acts",
    description:
      "Statutory noting and protesting of negotiable instruments, verification of board resolutions, and execution of cross-border commercial deeds.",
    turnaround: "Priority chamber service",
    examples: ["Bills of Exchange", "Board Certifications", "Statutory Protests"],
    iconName: "landmark",
    imageSrc: "/images/formal-signing.jpg",
    imageAlt: "Formal execution of corporate deed inside leather presentation folder",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Pre-Verification & Review",
    description:
      "Share your draft or instrument summary in advance—or bring documents to chambers—for a review of completeness and applicable stamp duty.",
    note: "Checklist confirmed prior to visit",
  },
  {
    number: "02",
    title: "Identity Verification",
    description:
      "Executants appear in person with valid original Government-issued photo identification (Passport, Aadhaar, or PAN) and witnesses where required.",
    note: "In-person appearance mandatory",
  },
  {
    number: "03",
    title: "Execution & Register Entry",
    description:
      "The instrument is signed before the Notary Public, oaths or affirmations are administered, and particulars are entered into the statutory register.",
    note: "Indexed under Notaries Rules, 1956",
  },
  {
    number: "04",
    title: "Official Seal & Release",
    description:
      "Adhesive notarial stamps, the embossed notarial seal, and signature are affixed, with certified documents released immediately alongside an official receipt.",
    note: "Immediate chamber handover",
  },
];

export const DOCUMENT_CHECKLIST = [
  "Original unsigned document (or pre-signed only where permitted by law)",
  "Original valid Government photo ID (Passport, Aadhaar Card, or PAN Card)",
  "Supporting originals when certifying true copies of certificates or deeds",
  "Two witnesses with valid photo ID for Powers of Attorney or Wills",
];

export const PILLARS: PillarItem[] = [
  {
    title: "Strict Statutory Compliance",
    description:
      "Every attestation is performed strictly under the Notaries Act, 1952 and Notaries Rules, 1956, with full sequential register indexing for future verification.",
  },
  {
    title: "Accepted by Courts, Banks & Consulates",
    description:
      "Our seal and formatting standards align with the requirements of Indian High Courts, scheduled banks, sub-registrar offices, and foreign embassies.",
  },
  {
    title: "Dedicated NRI & Cross-Border Desk",
    description:
      "Clear guidance on foreign-executed Powers of Attorney, MEA apostille prerequisites, and multi-jurisdictional document formatting.",
  },
  {
    title: "Transparent Chamber Schedule & Fees",
    description:
      "Predictable appointment windows, upfront clarity on stamp and notarial fees, and formal chamber receipts issued for every transaction.",
  },
];
