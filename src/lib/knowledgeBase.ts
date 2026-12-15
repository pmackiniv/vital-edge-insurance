export type ResourceItem = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  href?: string;
};

export const resources: ResourceItem[] = [
  {
    slug: "medicare-101",
    title: "Medicare 101 Education",
    summary: "Plain-language guide to Original Medicare, Medicare Advantage, Medigap, Part D, networks, prescriptions, and pharmacies.",
    tags: ["medicare"],
    href: "/medicare-101",
  },
  {
    slug: "turning-65-medicare",
    title: "Turning 65 Medicare Timeline",
    summary: "A practical Medicare timing checklist for people approaching 65.",
    tags: ["medicare"],
    href: "/turning-65-medicare",
  },
  {
    slug: "medicare-still-working",
    title: "Medicare when still working",
    summary: "Employer coverage, Part B timing, and creditable coverage review for workers past 65.",
    tags: ["medicare"],
    href: "/medicare-still-working",
  },
  {
    slug: "new-to-medicare",
    title: "New to Medicare",
    summary: "Primer on Medicare parts, enrollment windows, and what to prepare.",
    tags: ["medicare"],
  },
  {
    slug: "medicare-coverage-pathways",
    title: "Medicare coverage pathways",
    summary: "Client-friendly overview of Original Medicare, Medicare Advantage, Medigap, Part D, provider access, prescriptions, cost exposure, and county-specific availability.",
    tags: ["medicare", "medigap"],
  },
  {
    slug: "medicare-supplement-medigap",
    title: "Medicare Supplement (Medigap)",
    summary: "How Medicare Supplement plans pair with Original Medicare, what they cover, and who they tend to fit, for people who prefer that path over Medicare Advantage.",
    tags: ["medicare", "medigap"],
    href: "/medicare",
  },
  {
    slug: "part-d-basics",
    title: "Part D basics",
    summary: "Overview of Part D prescription coverage and timing.",
    tags: ["medicare", "prescriptions"],
  },
  {
    slug: "medicare-extra-help-lis",
    title: "Extra Help and LIS",
    summary: "Consumer-friendly education about Medicare Extra Help without eligibility promises.",
    tags: ["medicare", "prescriptions"],
    href: "/medicare-extra-help-lis",
  },
  {
    slug: "medicare-and-medicaid",
    title: "Medicare and Medicaid",
    summary: "Education for people who may have both Medicare and Medicaid.",
    tags: ["medicare"],
    href: "/medicare-and-medicaid",
  },
  {
    slug: "plan-ending-sep",
    title: "When a plan ends or leaves your area",
    summary: "What a plan termination or non-renewal means, the Special Enrollment Period it opens, and why the replacement decision should start from doctors, prescriptions, and timing.",
    tags: ["medicare"],
    href: "/medicare",
  },
  {
    slug: "ancillary-coverage",
    title: "Coverage that fills Medicare's gaps",
    summary: "Dental, vision, hearing, hospital indemnity, cancer, accident, and ambulance coverage that pairs with Medicare, and how to think about which gaps matter most.",
    tags: ["medicare", "ancillary"],
    href: "/ancillary",
  },
  {
    slug: "dental-vision-hearing",
    title: "Dental, vision, and hearing coverage",
    summary: "Standalone dental, vision, and hearing options for costs Original Medicare does not cover.",
    tags: ["ancillary"],
    href: "/ancillary",
  },
  {
    slug: "hospital-indemnity",
    title: "Hospital indemnity coverage",
    summary: "Cash-benefit hospital coverage that helps with hospital stays and related out-of-pocket costs alongside a Medicare plan.",
    tags: ["ancillary"],
    href: "/ancillary",
  },
  {
    slug: "cancer-accident-ambulance",
    title: "Cancer, accident, and ambulance coverage",
    summary: "Lump-sum cancer coverage, accident coverage, and ambulance benefits that protect against the bills Medicare leaves behind.",
    tags: ["ancillary"],
    href: "/ancillary",
  },
  {
    slug: "prescription-savings-basics",
    title: "Prescription savings basics",
    summary: "Ways to think about prescription costs and savings programs.",
    tags: ["medicare", "prescriptions"],
  },
  {
    slug: "what-to-bring",
    title: "What to bring to an appointment",
    summary: "Checklist of information to have ready before a discussion: Medicare card, doctor and hospital names, prescription list, and current coverage letters.",
    tags: ["medicare"],
  },
];

export function resourcesForTopic(topic: string) {
  const normalized = topic.toLowerCase();
  if (!normalized) return resources.slice(0, 3);

  if (normalized.includes("medigap") || normalized.includes("supplement")) {
    return resources.filter((item) => item.tags.includes("medigap")).slice(0, 4);
  }
  if (
    normalized.includes("ancillary") ||
    normalized.includes("dental") ||
    normalized.includes("vision") ||
    normalized.includes("hearing") ||
    normalized.includes("hospital") ||
    normalized.includes("cancer") ||
    normalized.includes("accident") ||
    normalized.includes("ambulance")
  ) {
    return resources.filter((item) => item.tags.includes("ancillary")).slice(0, 4);
  }
  if (normalized.includes("medicare")) {
    return resources.filter((item) => item.tags.includes("medicare")).slice(0, 4);
  }

  return resources.slice(0, 3);
}
