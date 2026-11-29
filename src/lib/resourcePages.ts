import { websiteScheduleUrl } from "./scheduling";
import { publishableStateAuthorityPages, publishedStateSlugBases } from "./stateAuthorityPages";

import { site, licensedStateNames } from "./site";
import { addLocalT65Guidance } from "./localT65Guidance";

export type ResourceSource = { label: string; href: string };

export type ResourceFaq = {
  question: string;
  answer: string;
  sources?: ResourceSource[];
};

export type ResourceBlock = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: ResourceSource[];
};

export type ResourceCard = {
  title: string;
  body: string;
};

export type ResourcePage = {
  slug: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  description: string;
  heroSubtitle: string;
  leadCategory:
    | "Medicare consumer review"
    | "Turning 65"
    | "Extra Help/Medicaid question"
    | "Community event request"
    | "Referral partner inquiry"
    | "LinkedIn lead"
    | "ACA/private health"
    | "Employer/private options";
  audience: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  primaryExternal?: boolean;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  secondaryExternal?: boolean;
  formVariant?: "consumer" | "event" | "partner";
  serviceType: string;
  areaServed?: string;
  cards: ResourceCard[];
  blocks: ResourceBlock[];
  faqs: ResourceFaq[];
  links: Array<{ label: string; href: string }>;
};

const medicareDisclosure =
  "Plan availability and eligibility vary by county and individual circumstances. Vital Edge Insurance is not connected with or endorsed by the U.S. Government or the federal Medicare program. Plan-specific Medicare Advantage or Part D discussions require appropriate appointment documentation.";

const tpmoDisclosure =
  "We do not offer every plan available in your area. We represent many organizations which offer several products in your area. Please contact Medicare.gov or 1-800-MEDICARE to get information on all of your options. You may also contact 1-800-MEDICARE (TTY users should call 1-877-486-2048), 24 hours a day, 7 days a week, or your local State Health Insurance Assistance Program (SHIP) to get information on all of your options. Can't find the plan you're looking for? Call me!";

const coreLinks = [
  { label: "Medicare 101", href: "/medicare-101" },
  { label: "Scope of Appointment", href: "/medicare-scope-of-appointment" },
  { label: "Turning 65", href: "/turning-65-medicare" },
  { label: "Still working past 65", href: "/medicare-still-working" },
  { label: "Extra Help and LIS", href: "/medicare-extra-help-lis" },
  { label: "Medicare and Medicaid", href: "/medicare-and-medicaid" },
  { label: "Request an event", href: "/medicare-educational-events" },
  { label: "Partner with Vital Edge", href: "/partner-with-vital-edge" },
];

const strategicPages: ResourcePage[] = [
  {
    slug: "medicare-101",
    eyebrow: "Medicare 101",
    title: "Medicare 101 Education",
    metaTitle: "Medicare 101 Education Across 12 States | Vital Edge Insurance",
    description:
      "Plain-language Medicare 101 education from Vital Edge Insurance covering Original Medicare, Medicare Advantage, Medigap, Part D, enrollment timing, networks, prescriptions, and pharmacies.",
    heroSubtitle:
      "A clear, local Medicare primer for people who want to understand the pieces before making any plan-specific decisions.",
    leadCategory: "Medicare consumer review",
    audience: "Medicare consumers and families",
    primaryCtaLabel: "Request Medicare Guidance",
    primaryCtaHref: "/contact?topic=medicare",
    secondaryCtaLabel: "Turning 65 Timeline",
    secondaryCtaHref: "/turning-65-medicare",
    serviceType: "Medicare education",
    areaServed: "Florida headquarters and 12-state approved service footprint",
    cards: [
      {
        title: "Original Medicare",
        body: "Part A generally relates to hospital coverage. Part B generally relates to medical coverage. Costs, timing, and coordination can depend on your situation.",
      },
      {
        title: "Medicare Advantage and Medigap",
        body: "Medicare Advantage and Medicare Supplement insurance work differently. Provider access, referrals, travel, and budget should be reviewed before a decision.",
      },
      {
        title: "Part D and pharmacies",
        body: "Prescription coverage should be reviewed using current medications and pharmacy preferences. Formularies and pharmacy networks can vary.",
      },
    ],
    blocks: [
      {
        title: "What Medicare 101 should cover",
        paragraphs: [
          "Medicare education should start with the basics: what Part A and Part B do, what they do not do, and why people often review additional coverage. The goal is to understand the moving parts before looking at plan-specific details.",
          "A practical review also includes enrollment periods, provider networks, prescription drug lists, preferred pharmacies, and how coverage can change by county. This helps people ask better questions and avoid rushed decisions.",
        ],
      },
      {
        title: "Why plan fit matters",
        bullets: [
          "Doctors and hospitals may participate differently across plan types.",
          "Prescription costs can depend on formulary tier, pharmacy, dosage, and coverage stage.",
          "Dental, vision, hearing, and hospital coverage may be handled separately or through certain plan designs.",
          "Plan-specific conversations require appropriate appointment documentation before recommendations are discussed.",
        ],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
    ],
    faqs: [
      {
        question: "Is Medicare 101 a plan recommendation?",
        answer:
          "No. Medicare 101 is general education. Plan-specific Medicare Advantage or Part D discussions require appropriate appointment documentation and licensed-agent follow-up.",
      },
      {
        question: "What should I prepare before a Medicare review?",
        answer:
          "Prepare your ZIP code, county, preferred doctors, prescription list, pharmacy preferences, current coverage, and any employer or retiree coverage details.",
      },
      {
        question: "Can plan availability change by county?",
        answer:
          "Yes. Plan availability, provider networks, benefits, and eligibility can vary by county and individual circumstances.",
      },
    ],
    links: coreLinks,
  },
  {
    slug: "turning-65-medicare",
    eyebrow: "Turning 65",
    title: "Turning 65 Medicare Timeline",
    metaTitle: `Turning 65 Medicare Help Across ${licensedStateNames.length} States | Vital Edge Insurance`,
    description:
      `Turning 65? Get Medicare enrollment guidance in St. Johns County and across ${licensedStateNames.length} licensed states. Review employer coverage, prepare your questions, and book a consultation.`,
    heroSubtitle:
      `Know when to enroll, how employer coverage fits, and what to bring. Personal guidance for St. Johns County, Nocatee, Jacksonville, and residents across our ${licensedStateNames.length} licensed states.`,
    leadCategory: "Turning 65",
    audience: "People approaching Medicare age",
    primaryCtaLabel: "Book a Turning 65 Appointment",
    primaryCtaHref: websiteScheduleUrl("https://calendly.com/pmackiniv27/turning-65-medicare-phone-appointment"),
    primaryExternal: true,
    secondaryCtaLabel: "Request a Callback",
    secondaryCtaHref: "#resource-lead-form",
    serviceType: "Turning 65 Medicare guidance",
    cards: [
      { title: "6 months before", body: "Start gathering your current coverage details and questions. Check whether you will be enrolled automatically or need to apply." },
      { title: "3 months before", body: "Your initial enrollment window generally opens three months before your 65th birthday month. Confirm your exact dates, including the special timing for a birthday on the first." },
      { title: "Before coverage starts", body: "Compare coverage paths carefully and document next steps before any plan-specific discussion." },
    ],
    blocks: [
      {
        title: "A practical Turning 65 sequence",
        bullets: [
          "Confirm whether you are already receiving Social Security benefits.",
          "Review whether Part A and Part B should start right away or coordinate with employer coverage.",
          "Gather current prescriptions, preferred doctors, and pharmacies.",
          "Understand the difference between Original Medicare, Medicare Advantage, Medigap, and Part D.",
          "Avoid submitting sensitive identifiers through web forms or chat.",
        ],
      },
      {
        title: "Start with your own enrollment dates",
        paragraphs: [
          "A first Medicare enrollment follows your eligibility dates. The fall Annual Enrollment Period is a separate opportunity to change health or drug plans. Do not wait for fall to find out when you should apply for Part A and Part B.",
          "If you already have Medicare because of a disability, or will keep working after 65, tell Patrick when you request an appointment. Your current coverage and Medicare effective dates determine which questions to review.",
        ],
        links: [
          { label: "Medicare.gov: When coverage starts", href: "https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start" },
          { label: "Medicare.gov: Joining a health or drug plan", href: "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/joining-a-plan" },
        ],
      },
      {
        title: `Turning 65 help across ${licensedStateNames.length} licensed states`,
        paragraphs: [
          `Vital Edge Insurance serves residents of ${licensedStateNames.slice(0, -1).join(", ")}, and ${licensedStateNames.at(-1)}. You can request a conversation even if you live outside Northeast Florida.`,
          "Select your state and share your county or ZIP code when you request guidance. We start with your Medicare Part A and Part B dates and current coverage. Plan availability, carrier appointments, enrollment requirements, and provider access must be checked for your location and circumstances.",
        ],
        links: [{ label: "View our licensed states and license information", href: "/licensed-states" }],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
    ],
    faqs: [
      {
        question: "Will I be enrolled in Medicare automatically when I turn 65?",
        answer: "If you receive Social Security retirement or disability benefits at least four months before turning 65, Medicare says you will generally receive Part A and Part B automatically. Check your welcome package and coverage dates. If you are not on that path, you may need to apply. Medicare Advantage, Part D, and Medigap require separate coverage decisions.",
        sources: [{ label: "Medicare.gov: Social Security benefits before 65", href: "https://www.medicare.gov/basics/get-started-with-medicare/before-65" }],
      },
      {
        question: "When is my first chance to sign up for Medicare?",
        answer: "For most people turning 65, the Initial Enrollment Period includes the three months before the birthday month, the birthday month, and the next three months. The month you enroll affects when coverage starts. A birthday on the first of the month changes the timing, so verify your dates before choosing a start date.",
        sources: [{ label: "Medicare.gov: Initial enrollment and coverage dates", href: "https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start" }],
      },
      {
        question: "Do I have to wait for Annual Enrollment if I am turning 65?",
        answer: "No. Your first Medicare enrollment window is based on your eligibility, and it can occur throughout the year. Annual Enrollment, October 15 through December 7, is a separate period for health and drug plan choices. A Medicare Advantage or Part D enrollment also requires the applicable Medicare coverage, service area, and enrollment period.",
        sources: [{ label: "Medicare.gov: When you can join a plan", href: "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/joining-a-plan" }],
      },
      {
        question: "Do I need Part B at 65 if I still have employer coverage?",
        answer: "It depends on whether coverage is based on your or your spouse's current employment, the employer's size, and how the plan pays with Medicare. COBRA and retiree coverage do not offer the same Part B enrollment protections as coverage based on current employment. Ask the benefits administrator before delaying Part B. Check prescription coverage separately for Part D.",
        sources: [
          { label: "Medicare.gov: Employer coverage and when to sign up", href: "https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-can-i-sign-up-for-medicare" },
          { label: "Medicare.gov: COBRA and Medicare", href: "https://www.medicare.gov/basics/get-started-with-medicare/medicare-basics/working-past-65/cobra-coverage" },
        ],
      },
      {
        question: "Where do I apply for Medicare Part A and Part B?",
        answer: "If you need to apply, use SSA's Medicare sign-up page or call Social Security at 1-800-772-1213 for help with Part A and Part B enrollment. A consultation with Vital Edge helps you prepare; booking an appointment does not enroll you in Medicare.",
        sources: [{ label: "SSA: Sign up for Medicare", href: "https://www.ssa.gov/medicare/sign-up" }],
      },
      {
        question: "What should I prepare for my first Medicare appointment?",
        answer: "Have your county and ZIP code, any Part A and Part B start dates, current coverage details, employer coverage dates, doctors and hospitals, and prescriptions with doses and pharmacies ready. Include questions about costs or travel. You can request help before you have a Medicare card. Keep Medicare numbers, Social Security numbers, and medical records out of this public form.",
        sources: [{ label: "Medicare.gov: Preparing to choose coverage", href: "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/joining-a-plan" }],
      },
    ],
    links: [
      { label: "Medicare help in St. Johns County", href: "/st-johns-county-medicare-help" },
      { label: "Medicare help in Nocatee", href: "/nocatee-medicare-help" },
      { label: `Our ${licensedStateNames.length} licensed states`, href: "/licensed-states" },
      ...coreLinks.filter((link) => link.href !== "/turning-65-medicare"),
    ],
  },
  {
    slug: "medicare-still-working",
    eyebrow: "Still working past 65",
    title: "Medicare When You Are Still Working",
    metaTitle: "Medicare While Still Working Past 65 | Vital Edge Insurance",
    description:
      "Turning 65 and still working? Ask your benefits team these five questions about employer coverage, Medicare Part B, prescription coverage, and HSA timing.",
    heroSubtitle:
      "Turning 65 and still working? Get clear on how your job-based coverage works with Medicare before you enroll or make a change.",
    leadCategory: "Employer/private options",
    audience: "Workers age 65 and older",
    primaryCtaLabel: "Book a 20-minute Turning 65 call",
    primaryCtaHref: websiteScheduleUrl("https://calendly.com/pmackiniv27/turning-65-medicare-phone-appointment"),
    primaryExternal: true,
    secondaryCtaLabel: "Turning 65 Timeline",
    secondaryCtaHref: "/turning-65-medicare",
    serviceType: "Employer Medicare coordination education",
    cards: [
      { title: "Employer size matters", body: "Coordination rules can differ based on employer size and whether coverage is active employee coverage." },
      { title: "Part B timing matters", body: "Delaying or starting Part B should be reviewed carefully to reduce gaps or penalty risk." },
      { title: "Drug coverage matters", body: "Creditable prescription coverage should be confirmed before relying on employer or retiree coverage." },
    ],
    blocks: [
      {
        title: "Five questions to ask your benefits team",
        paragraphs: [
          "If you or your spouse get health insurance through a current job, ask your benefits team these questions before you enroll in Medicare or drop your work coverage.",
        ],
        bullets: [
          "Which plan pays first when I turn 65? Does my work plan expect me to have Medicare Part A or Part B?",
          "When does my work coverage end? Ask for the exact date and how a change would affect your spouse or dependents.",
          "Is my prescription coverage creditable for Medicare? Ask for the current written creditable coverage notice and keep a copy.",
          "If I contribute to an HSA, what timing should I check before applying? Premium-free Medicare Part A can sometimes start retroactively.",
          "If I’m applying for Part B based on current employment, can you confirm my coverage dates and complete Section B of CMS-L564 if Social Security needs it?",
        ],
        links: [
          { label: "CMS: Creditable prescription drug coverage", href: "https://www.cms.gov/medicare/employers-plan-sponsors/creditable-coverage" },
          { label: "CMS-L564: Request for Employment Information", href: "https://www.cms.gov/cms-l564-request-employment-information" },
        ],
      },
      {
        title: "Before delaying Part B or dropping work coverage",
        paragraphs: [
          "COBRA and retiree coverage work differently from coverage through a current job. Check your timing with Medicare or Social Security before delaying Part B or dropping coverage. This checklist is general education, not a plan recommendation or an eligibility determination.",
        ],
        links: [
          { label: "Medicare.gov: Working past 65", href: "https://www.medicare.gov/basics/get-started-with-medicare/medicare-basics/working-past-65" },
          { label: "Social Security: Signing up for Part B", href: "https://www.ssa.gov/medicare/sign-up/part-b-only" },
        ],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure] },
    ],
    faqs: [
      { question: "Can I keep employer coverage after 65?", answer: "Many people can, but Medicare timing and coordination depend on employment status, employer size, and coverage details." },
      { question: "What is creditable coverage?", answer: "Creditable coverage generally means coverage that meets certain standards. You should confirm creditable status with the employer or plan administrator." },
    ],
    links: coreLinks,
  },
  {
    slug: "medicare-extra-help-lis",
    eyebrow: "Extra Help and LIS",
    title: "Medicare Extra Help and LIS Education",
    metaTitle: "Medicare Extra Help and LIS Education | Vital Edge Insurance",
    description:
      "Consumer-friendly education about Medicare Extra Help and the Low-Income Subsidy without promising eligibility or specific outcomes.",
    heroSubtitle:
      "Learn what Extra Help and LIS generally mean, what information may be reviewed, and why eligibility should not be assumed.",
    leadCategory: "Extra Help/Medicaid question",
    audience: "People with Medicare prescription cost questions",
    primaryCtaLabel: "Ask an Extra Help Question",
    primaryCtaHref: "/contact?topic=extra-help-lis",
    secondaryCtaLabel: "Medicare and Medicaid",
    secondaryCtaHref: "/medicare-and-medicaid",
    serviceType: "Extra Help and LIS education",
    cards: [
      { title: "What it may help with", body: "Extra Help may reduce certain Medicare prescription drug costs for eligible people." },
      { title: "Eligibility is not promised", body: "Eligibility depends on official rules and personal circumstances. Vital Edge does not promise eligibility." },
      { title: "Prepare the basics", body: "A review may include county, current coverage, prescription needs, and where to apply or verify status." },
    ],
    blocks: [
      {
        title: "Plain-language overview",
        paragraphs: [
          "Extra Help, also called LIS, is related to help with Medicare prescription drug costs for people who meet eligibility rules. It is important to verify status through official channels and avoid assuming qualification.",
          "A local resource can help you understand what questions to ask, what notices to look for, and how prescription coverage may interact with other programs.",
        ],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
    ],
    faqs: [
      { question: "Does this page tell me I qualify?", answer: "No. Eligibility must be confirmed through official program rules and individual circumstances." },
      { question: "Can Extra Help affect prescription costs?", answer: "It may reduce certain costs for eligible people, but details depend on official eligibility and coverage." },
    ],
    links: coreLinks,
  },
  {
    slug: "medicare-and-medicaid",
    eyebrow: "Medicare and Medicaid",
    title: "Medicare and Medicaid Education",
    metaTitle: "Medicare and Medicaid Guidance | Vital Edge Insurance",
    description:
      "Educational guidance for people who may have both Medicare and Medicaid, including county-based plan availability, eligibility review, and D-SNP considerations.",
    heroSubtitle:
      "Some people have both Medicare and Medicaid. Additional plan options may exist, but eligibility and availability must be verified.",
    leadCategory: "Extra Help/Medicaid question",
    audience: "People with Medicare and Medicaid questions",
    primaryCtaLabel: "Ask a Medicare and Medicaid Question",
    primaryCtaHref: "/contact?topic=medicare-medicaid",
    secondaryCtaLabel: "D-SNP Education",
    secondaryCtaHref: "/medicare/d-snp",
    serviceType: "Medicare and Medicaid education",
    cards: [
      { title: "Dual coverage basics", body: "Some people receive Medicare and Medicaid. The details depend on eligibility, state rules, and county." },
      { title: "D-SNP is not assumed", body: "Certain Special Needs Plan options may be available, but eligibility must be confirmed." },
      { title: "County review", body: "Provider networks, benefits, and plan availability can vary by county and individual circumstances." },
    ],
    blocks: [
      {
        title: "What to review first",
        bullets: [
          "Current Medicare coverage.",
          "Current Medicaid status and notices.",
          "County, ZIP code, doctors, prescriptions, and pharmacies.",
          "Whether a plan-specific conversation requires appointment documentation.",
        ],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
    ],
    faqs: [
      { question: "Does Medicaid automatically mean I qualify for a D-SNP?", answer: "No. Eligibility and plan availability must be verified based on individual circumstances and county." },
      { question: "Can networks still matter?", answer: "Yes. Provider networks and pharmacies should be reviewed for any plan-specific option." },
    ],
    links: coreLinks,
  },
  {
    slug: "medicare-educational-events",
    eyebrow: "Community education",
    title: "Request a Medicare 101 Educational Event",
    metaTitle: "Request a Medicare 101 Educational Event | Vital Edge Insurance",
    description:
      "Churches, senior centers, libraries, community groups, senior apartments, assisted living communities, nursing homes, and local organizations can request an educational Medicare 101 presentation.",
    heroSubtitle:
      "Bring a clear, no-cost Medicare 101 presentation to a community group without high-pressure sales language.",
    leadCategory: "Community event request",
    audience: "Community organizations",
    primaryCtaLabel: "Request an Educational Event",
    primaryCtaHref: "#resource-lead-form",
    secondaryCtaLabel: "Partner With Vital Edge",
    secondaryCtaHref: "/partner-with-vital-edge",
    formVariant: "event",
    serviceType: "Community Medicare education event",
    cards: [
      { title: "For senior centers", body: "Offer a plain-language Medicare basics session with time for general questions." },
      { title: "For churches and groups", body: "Support members with education on timing, coverage terms, and next steps." },
      { title: "For libraries and communities", body: "Host a practical education session that respects compliance boundaries." },
    ],
    blocks: [
      {
        title: "What the event covers",
        bullets: [
          "Original Medicare, Medicare Advantage, Medigap, Part D, enrollment periods, provider networks, prescriptions, and pharmacies.",
          "How to prepare for a licensed appointment when someone needs plan-specific help.",
          "Why plan availability, eligibility, provider networks, and benefits can vary by county and personal circumstances.",
        ],
      },
      {
        title: "Compliance boundaries",
        paragraphs: [
          "The presentation is educational. Plan-specific Medicare Advantage or Part D discussions require appropriate appointment documentation before individual recommendations are discussed.",
          medicareDisclosure,
          tpmoDisclosure,
        ],
      },
    ],
    faqs: [
      { question: "Is the event a sales meeting?", answer: "The requested presentation is educational. Plan-specific conversations require proper appointment documentation." },
      { question: "Who can request an event?", answer: "Churches, senior centers, libraries, community centers, senior apartments, assisted living communities, nursing homes, and local organizations may request an event." },
    ],
    links: coreLinks,
  },
  {
    slug: "partner-with-vital-edge",
    eyebrow: "Referral partners",
    title: "Partner With Vital Edge Insurance",
    metaTitle: "Partner With Vital Edge Insurance | Medicare Referral Resource",
    description:
      "Referral partner page for doctors, dentists, pharmacies, financial advisors, elder law attorneys, churches, senior centers, home health agencies, and senior communities.",
    heroSubtitle:
      "A local, education-first resource for Medicare and health coverage questions that your clients, patients, members, or residents may be asking.",
    leadCategory: "Referral partner inquiry",
    audience: "Referral partners",
    primaryCtaLabel: "Start a Partner Conversation",
    primaryCtaHref: "#resource-lead-form",
    secondaryCtaLabel: "Request an Event",
    secondaryCtaHref: "/medicare-educational-events",
    formVariant: "partner",
    serviceType: "Referral partner Medicare education",
    cards: [
      { title: "For Doctors' Offices", body: "A resource for patients with Medicare timing, provider network, and coverage questions without implying provider endorsement." },
      { title: "For Dental Offices", body: "Help patients understand how dental, vision, hearing, and Medicare questions may intersect." },
      { title: "For Pharmacies", body: "Offer a referral path for people asking about prescription coverage, Part D timing, and pharmacy networks." },
      { title: "For Senior Centers", body: "Support general Medicare education and appointment scheduling with compliance-first boundaries." },
      { title: "For Churches and Community Groups", body: "Provide education-first guidance for members and caregivers in plain language." },
      { title: "For Financial Advisors and Elder Law Attorneys", body: "Give clients a coverage resource for Medicare timing, plan-fit questions, and private health options." },
      { title: "For Senior Living Communities", body: "Help residents and families understand Medicare basics, provider networks, and prescription review preparation." },
    ],
    blocks: [
      {
        title: "How Vital Edge supports partners",
        paragraphs: [
          "Vital Edge can serve as a local Medicare and health coverage education resource. The goal is not to imply endorsement by your organization, but to give people a clear next step when coverage questions come up.",
          "Patrick Mackin IV helps people understand timing, coverage pathways, provider network considerations, prescription coverage, and when a licensed appointment is required.",
        ],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
    ],
    faqs: [
      { question: "Does a partner relationship imply endorsement?", answer: "No. Any referral relationship should be framed as access to an education-first resource, not endorsement by the organization." },
      { question: "Can Vital Edge help with educational events?", answer: "Yes. Community organizations can request Medicare 101 educational presentations with compliance-safe boundaries." },
    ],
    links: coreLinks,
  },
  {
    slug: "medicare-resource-tables",
    eyebrow: "Resource tables",
    title: "Medicare Resource Tables",
    metaTitle: "Compliant Medicare Resource Tables | Vital Edge Insurance",
    description:
      "Compliant Medicare resource tables for approved community locations such as grocery stores, pharmacies, libraries, community centers, and senior events.",
    heroSubtitle:
      "A calm, educational table for general Medicare questions and appointment scheduling at approved community locations.",
    leadCategory: "Community event request",
    audience: "Community locations",
    primaryCtaLabel: "Request a Resource Table",
    primaryCtaHref: "#resource-lead-form",
    secondaryCtaLabel: "Request an Event",
    secondaryCtaHref: "/medicare-educational-events",
    formVariant: "event",
    serviceType: "Medicare resource table",
    cards: [
      { title: "General education", body: "The table is for Medicare basics, timing questions, and appointment scheduling." },
      { title: "Approved locations", body: "Examples include grocery stores, pharmacies, community centers, libraries, and senior events when approved." },
      { title: "No high-pressure setup", body: "The table should feel useful, calm, and compliance-first, not like a high-pressure sales booth." },
    ],
    blocks: [
      {
        title: "What the table is for",
        bullets: [
          "Answering general Medicare education questions.",
          "Helping visitors know what to prepare for a licensed appointment.",
          "Scheduling follow-up when a visitor asks for plan-specific help.",
          "Avoiding sensitive identifiers at the table or through web forms.",
        ],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
    ],
    faqs: [
      { question: "Can plan-specific questions be answered at the table?", answer: "Plan-specific Medicare Advantage or Part D discussions require appropriate appointment documentation." },
      { question: "Can a table be requested for a local event?", answer: "Yes. Use the request form with location, audience type, date, and notes." },
    ],
    links: coreLinks,
  },
  {
    slug: "linkedin-medicare-resources",
    eyebrow: "LinkedIn resources",
    title: "Medicare and Health Coverage Resources From Patrick",
    metaTitle: "LinkedIn Medicare Resources | Patrick Mackin IV | Vital Edge Insurance",
    description:
      "A LinkedIn landing page for Patrick Mackin IV with Medicare 101, Turning 65, Still Working Past 65, Extra Help/LIS, Medicare and Medicaid, events, partners, and consultation links.",
    heroSubtitle:
      "If you came from LinkedIn, start here for education-first Medicare and health coverage resources from Patrick Mackin IV.",
    leadCategory: "LinkedIn lead",
    audience: "LinkedIn visitors",
    primaryCtaLabel: "Schedule a Consultation",
    primaryCtaHref: "/contact?source=linkedin",
    secondaryCtaLabel: "Medicare 101",
    secondaryCtaHref: "/medicare-101",
    serviceType: "LinkedIn Medicare education hub",
    cards: [
      { title: "Start with Medicare 101", body: "Review Original Medicare, Advantage, Medigap, Part D, networks, prescriptions, and timing." },
      { title: "Approaching 65", body: "Use the Turning 65 timeline and still-working guide before making timing decisions." },
      { title: "Community and partner work", body: "Request an educational event, resource table, or referral partner conversation." },
    ],
    blocks: [
      {
        title: "Connect with Patrick on LinkedIn",
        paragraphs: [
          "Connect with Patrick on LinkedIn for Medicare and health coverage education, local Medicare 101 posts, and compliance-first coverage resources.",
        ],
      },
      {
        title: "Resource map",
        bullets: [
          "Medicare 101 education.",
          "Turning 65 guidance.",
          "Still working past 65.",
          "Extra Help and Medicare/Medicaid education.",
          "Community Medicare 101 event requests.",
          "Referral partner resources.",
        ],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure] },
    ],
    faqs: [
      { question: "Can I ask plan-specific Medicare questions from LinkedIn?", answer: "You can request follow-up. Plan-specific Medicare Advantage or Part D discussions require appropriate appointment documentation." },
      { question: "Is this page only for Medicare?", answer: "No. It also connects to ACA, private health, employer/private options, ancillary coverage, and partner resources." },
    ],
    links: coreLinks,
  },
  {
    slug: "medicare-scope-of-appointment",
    eyebrow: "Scope of Appointment",
    title: "What a Medicare Scope of Appointment Is",
    metaTitle: "Medicare Scope of Appointment: What It Is and Why You Sign One | Vital Edge Insurance",
    description:
      "A plain-language explanation of the Medicare Scope of Appointment: what the form does, why CMS requires it 48 hours before a plan-specific appointment, what signing does not do, and whether you can decline.",
    heroSubtitle:
      "It is the form where you set the agenda. Once you choose the topics, those are the only products a licensed agent is permitted to raise.",
    leadCategory: "Medicare consumer review",
    audience: "Medicare consumers preparing for an appointment",
    primaryCtaLabel: "Complete your Scope of Appointment",
    primaryCtaHref: "/scope-of-appointment",
    secondaryCtaLabel: "Medicare 101",
    secondaryCtaHref: "/medicare-101",
    serviceType: "Medicare appointment documentation",
    areaServed: "Florida headquarters and 12-state approved service footprint",
    cards: [
      {
        title: "You choose the topics",
        body: "You check the product types you want covered. The agent may not introduce a product you did not select without documenting a new scope.",
      },
      {
        title: "Signing enrolls you in nothing",
        body: "The form does not enroll you, does not change your current coverage, and does not obligate you to buy anything.",
      },
      {
        title: "Agreed before the appointment",
        body: "The scope is recorded before a plan-specific appointment. For CY2027 marketing, beginning October 1, 2026, CMS removed the former 48-hour wait, though the form itself remains.",
      },
    ],
    blocks: [
      {
        title: "What the form actually does",
        paragraphs: [
          "A Scope of Appointment is a short record of what you and a licensed agent agreed to discuss before a Medicare sales or marketing appointment. The Centers for Medicare & Medicaid Services requires agents to document it so that both people arrive with the same understanding of the agenda.",
          "In practice it works as a limit on the agent, not on you. If you check only prescription drug coverage, that is the conversation you get. Bringing up a product you did not select requires documenting a new scope first, which is why the form is worth taking seriously rather than treating as a formality.",
        ],
      },
      {
        title: "What happened to the 48-hour rule",
        paragraphs: [
          "For several years the scope had to be documented at least 48 hours before a plan-specific appointment, with limited exceptions such as beneficiary-initiated walk-ins and appointments falling in the last four days of a valid enrollment period.",
          "For CY2027 marketing, beginning October 1, 2026, CMS removed that 48-hour wait. What did not change is the scope itself: the product types still have to be agreed and recorded before the personal marketing appointment. In practice that means you can now book a plan-specific review for tomorrow, or later today, and still complete the form properly.",
          "Carriers and field marketing organizations may apply their own stricter timing, so a particular appointment can still be scheduled further out.",
        ],
      },
      {
        title: "What signing does not do",
        bullets: [
          "It does not enroll you in any plan.",
          "It does not change or cancel your current coverage.",
          "It does not obligate you to buy anything or to make a decision.",
          "It does not give permission for unrelated marketing contact.",
          "It does not require you to bring identification numbers. Never put a Social Security number or Medicare Beneficiary Identifier on a scope form.",
        ],
      },
      {
        title: "Can you decline?",
        paragraphs: [
          "Yes. Declining does not cost you an appointment. Without a documented scope the conversation stays on general Medicare education, and a scope can be completed later if you decide you want a plan-specific review.",
          "Free, unbiased counselling is also available from your state's SHIP programme at shiphelp.org, and from Medicare directly at 1-800-MEDICARE.",
        ],
      },
      { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
    ],
    faqs: [
      {
        question: "What is a Medicare Scope of Appointment?",
        answer:
          "It is a form documenting which Medicare product types you have agreed to discuss with a licensed agent before a sales or marketing appointment. CMS requires agents to document it so the appointment stays limited to the topics you selected.",
      },
      {
        question: "Does signing a Scope of Appointment enroll me in a plan?",
        answer:
          "No. Signing does not enroll you in a plan, does not affect your current enrollment, and does not obligate you to buy anything. It only records what may be discussed.",
      },
      {
        question: "Do I still have to sign a Scope of Appointment 48 hours in advance?",
        answer:
          "No. For CY2027 marketing, beginning October 1, 2026, CMS removed the 48-hour wait between documenting the scope and the appointment. The Scope of Appointment itself was not removed; the product types still have to be agreed and recorded before a plan-specific appointment. Individual carriers may still apply stricter timing.",
      },
      {
        question: "Did CMS get rid of the Scope of Appointment?",
        answer:
          "No. Only the 48-hour waiting period was removed for CY2027 marketing beginning October 1, 2026. The scope is still required before any plan-specific Medicare Advantage or Part D discussion, and the agent still may not raise a product you did not select.",
      },
      {
        question: "Can I refuse to sign a Scope of Appointment?",
        answer:
          "Yes. You can decline and still keep the appointment. Without a documented scope the discussion stays on general Medicare education rather than specific plans, and you can complete one later if you want a plan-specific review.",
      },
      {
        question: "What information does a Scope of Appointment ask for?",
        answer:
          "Your name, ZIP code, how the contact began, the product types you want discussed, the appointment date and time, and your signature. It should never ask for your Social Security number or Medicare Beneficiary Identifier.",
      },
      {
        question: "Can the agent discuss a product I did not check?",
        answer:
          "Not without documenting a new scope. If the conversation turns to a product you did not select, the agent must record a new Scope of Appointment before discussing it.",
      },
      {
        question: "How long is a Scope of Appointment kept?",
        answer:
          "Scope of Appointment documentation is subject to CMS record retention requirements. Vital Edge Insurance retains these records for ten years.",
      },
    ],
    links: coreLinks,
  },
];

const floridaPage: ResourcePage = {
  slug: "florida-medicare-help",
  eyebrow: "Florida Medicare help",
  title: "Florida Medicare Help",
  metaTitle: "Florida Medicare Help from a Florida-Licensed Agent | Vital Edge Insurance",
  description:
    "Florida Medicare education from Patrick Mackin IV, a Jacksonville-based, Florida-licensed health insurance agent (license G275791, NPN 21729046). Review enrollment timing, county availability, provider networks, prescriptions, and free official Florida resources.",
  heroSubtitle:
    "Jacksonville-based and Florida-licensed, with county-by-county Medicare education for households across the state.",
  leadCategory: "Medicare consumer review",
  audience: "Florida Medicare consumers and families",
  primaryCtaLabel: "Request Florida Medicare Guidance",
  primaryCtaHref: "/contact?topic=medicare&state=Florida",
  secondaryCtaLabel: "Medicare 101",
  secondaryCtaHref: "/medicare-101",
  serviceType: "State Medicare education",
  areaServed: "Florida",
  cards: [
    {
      title: "Florida-licensed and verifiable",
      body: "Patrick Mackin IV holds an active Florida life and health insurance license (G275791, NPN 21729046), based in Jacksonville, Duval County. Verify it anytime on the Florida Department of Financial Services licensee search.",
    },
    {
      title: "County matters in Florida",
      body: "Plan availability, provider networks, benefits, and eligibility vary by Florida county, so what is available in Duval County can differ from Miami-Dade, Orange, Sumter, or the Panhandle. A useful review always starts with your county and ZIP code.",
    },
    {
      title: "Free official help exists",
      body: "Florida's SHINE program (Serving Health Insurance Needs of Elders), run by the Florida Department of Elder Affairs, offers free, unbiased Medicare counseling. Vital Edge encourages using official resources alongside licensed-agent guidance.",
    },
  ],
  blocks: [
    {
      title: "Medicare guidance in Florida",
      paragraphs: [
        "Vital Edge Insurance is headquartered in Jacksonville and provides education-first Medicare guidance for Florida residents who want to understand coverage paths before discussing plan-specific options.",
        "A useful review starts with your county, ZIP code, current coverage, doctors, hospitals, prescriptions, preferred pharmacies, budget, and enrollment timing. Florida's mix of large metro counties and rural counties means plan availability genuinely differs across the state.",
      ],
    },
    {
      title: "About your licensed agent",
      paragraphs: [
        "Patrick Mackin IV is a Florida-resident licensed agent (Florida license G275791, National Producer Number 21729046) based in Jacksonville, Duval County. The license record, including active status and carrier appointments, is publicly verifiable through the Florida Department of Financial Services licensee search linked below.",
        "Reviewed by Patrick Mackin IV. Last reviewed July 28, 2026.",
      ],
    },
    {
      title: "Official Florida and federal resources",
      bullets: [
        "Medicare.gov and 1-800-MEDICARE for complete plan information for your area.",
        "SHINE, Florida's State Health Insurance Assistance Program, for free unbiased counseling (find it via the national SHIP locator).",
        "The Florida Department of Financial Services for license verification and insurance consumer help.",
      ],
    },
    { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
  ],
  faqs: [
    {
      question: "Is Vital Edge Insurance licensed in Florida?",
      answer:
        "Yes. Patrick Mackin IV holds an active Florida life and health license (G275791, NPN 21729046), based in Jacksonville. You can verify the license on the Florida Department of Financial Services licensee search at any time.",
    },
    {
      question: "Does Medicare plan availability vary within Florida?",
      answer:
        "Yes. Plan availability, provider networks, benefits, and eligibility vary by county and individual circumstances. Your county and ZIP code are the starting point for any accurate review.",
    },
    {
      question: "Is there free official Medicare help in Florida?",
      answer:
        "Yes. SHINE (Serving Health Insurance Needs of Elders), a program of the Florida Department of Elder Affairs, provides free, unbiased, confidential Medicare counseling statewide. Medicare.gov and 1-800-MEDICARE list every option in your area.",
    },
    {
      question: "Can I get plan-specific guidance right away?",
      answer:
        "General education can start anytime. Plan-specific Medicare Advantage or Part D discussions require appropriate appointment documentation.",
    },
  ],
  links: [
    { label: "Verify Patrick's Florida license (FL DFS)", href: "https://licenseesearch.fldfs.com/Licensee/2723002" },
    { label: "Medicare.gov", href: "https://www.medicare.gov" },
    { label: "Find SHINE via the SHIP locator", href: "https://www.shiphelp.org" },
    ...coreLinks,
  ],
};

const wisconsinPage: ResourcePage = {
  slug: "wisconsin-medicare-help",
  eyebrow: "Wisconsin Medicare help",
  title: "Wisconsin Medicare Help",
  metaTitle: "Wisconsin Medicare Help from a Licensed Broker | Vital Edge Insurance",
  description:
    "Wisconsin Medicare education from Patrick Mackin IV (NPN 21729046). Review county availability across 72 Wisconsin counties, Wisconsin's unique base-plan plus rider Medigap rules, doctor networks, prescriptions, and free official SHIP resources.",
  heroSubtitle:
    "Licensed Medicare guidance for Wisconsin residents across all 72 counties, including Milwaukee, Madison, Green Bay, Fox Valley, and rural northern communities.",
  leadCategory: "Medicare consumer review",
  audience: "Wisconsin Medicare consumers and families",
  primaryCtaLabel: "Request Wisconsin Medicare Guidance",
  primaryCtaHref: "/contact?topic=medicare&state=Wisconsin",
  secondaryCtaLabel: "Medicare 101",
  secondaryCtaHref: "/medicare-101",
  serviceType: "State Medicare education",
  areaServed: "Wisconsin",
  cards: [
    {
      title: "Wisconsin Medigap works differently",
      body: "Wisconsin is one of only three states that uses a standardized base Medicare Supplement plan with optional riders instead of standard lettered plans like Plan G or Plan N.",
    },
    {
      title: "72 Wisconsin counties and regional networks",
      body: "Provider access differs across Milwaukee, Dane County (Madison), Brown County (Green Bay), the Fox Valley, and northern Wisconsin counties. Reviews start with your county, ZIP code, and hospital system.",
    },
    {
      title: "Licensed broker and free official help",
      body: "Patrick Mackin IV (NPN 21729046) provides one-on-one Wisconsin Medicare reviews alongside free unbiased counseling available through Wisconsin's SHIP program and the Wisconsin Office of the Commissioner of Insurance.",
    },
  ],
  blocks: [
    {
      title: "Medicare guidance in Wisconsin",
      paragraphs: [
        "Vital Edge Insurance provides education-first Medicare guidance for Wisconsin residents who want clear answers before making any plan-specific decision.",
        "Wisconsin stands out for two big reasons during a Medicare review: first, Wisconsin Medicare Supplement policies use a standardized Basic Benefit plan paired with selectable riders rather than federal Plan G or Plan N labels; second, Medicare Advantage networks vary sharply across southeastern Wisconsin, south-central Wisconsin, northeastern Wisconsin, and rural northern counties.",
        "Every review starts with your Wisconsin county, ZIP code, doctors, hospital systems, prescriptions, preferred pharmacies, budget, and enrollment timing.",
      ],
    },
    {
      title: "About your licensed broker",
      paragraphs: [
        "Patrick Mackin IV is an independent licensed Medicare broker (National Producer Number 21729046, Florida Resident License #G275791) serving clients across 13 licensed states including Wisconsin. Producer records can be verified through the Wisconsin Office of the Commissioner of Insurance linked below.",
      ],
    },
    {
      title: "Official Wisconsin and federal resources",
      bullets: [
        "Medicare.gov and 1-800-MEDICARE for complete plan information for your Wisconsin ZIP code.",
        "Wisconsin's State Health Insurance Assistance Program (SHIP) for free, unbiased Medicare counseling via shiphelp.org.",
        "Wisconsin Office of the Commissioner of Insurance (oci.wi.gov) for state licensing verification and consumer guides.",
      ],
    },
    { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
  ],
  faqs: [
    {
      question: "Why do Wisconsin Medigap plans look different from Plan G or Plan N?",
      answer:
        "Wisconsin is a waiver state that standardizes Medicare Supplement coverage around a Basic Benefit plan plus optional riders (such as Part A deductible, Part B excess charges, or foreign travel emergency) rather than federal lettered plans.",
    },
    {
      question: "Do Medicare Advantage options vary across Wisconsin counties?",
      answer:
        "Yes. Plan availability and provider networks are set by county across Wisconsin's 72 counties, so plans available in Milwaukee or Dane County can differ from Brown County, Marathon County, or northern rural counties.",
    },
    {
      question: "Is Vital Edge Insurance licensed to help Wisconsin residents?",
      answer:
        "Yes. Patrick Mackin IV (NPN 21729046) serves Medicare clients across 13 licensed states including Wisconsin. You can verify producer licensing through the Wisconsin Office of the Commissioner of Insurance at oci.wi.gov.",
    },
    {
      question: "Where can Wisconsin residents get free unbiased Medicare counseling?",
      answer:
        "Free, unbiased counseling is available through Wisconsin's State Health Insurance Assistance Program (find local contacts at shiphelp.org), Medicare.gov, and 1-800-MEDICARE.",
    },
  ],
  links: [
    { label: "Wisconsin Office of the Commissioner of Insurance", href: "https://oci.wi.gov" },
    { label: "Medicare.gov", href: "https://www.medicare.gov" },
    { label: "Find Wisconsin SHIP via shiphelp.org", href: "https://www.shiphelp.org" },
    ...coreLinks,
  ],
};

const theVillagesPage: ResourcePage = {
  slug: "the-villages-medicare-help",
  eyebrow: "The Villages Medicare help",
  title: "The Villages Medicare Help",
  metaTitle: "The Villages Medicare Help (Sumter, Marion & Lake Counties) | Vital Edge Insurance",
  description:
    "Local Florida Medicare education for The Villages residents across Sumter (32162, 32163), Marion (32159), and Lake counties from Patrick Mackin IV (FL License #G275791, NPN 21729046).",
  heroSubtitle:
    "Florida-licensed Medicare guidance tailored for The Villages across Sumter, Marion, and Lake counties, focusing on primary care access, hospital networks, prescriptions, and 2027 plan changes.",
  leadCategory: "Medicare consumer review",
  audience: "The Villages Medicare residents and families",
  primaryCtaLabel: "Request The Villages Medicare Guidance",
  primaryCtaHref: "/contact?topic=medicare&area=The%20Villages",
  secondaryCtaLabel: "Florida Medicare Hub",
  secondaryCtaHref: "/florida-medicare-help",
  serviceType: "Local Medicare education",
  areaServed: "The Villages, Sumter County, Marion County, and Lake County, Florida",
  cards: [
    {
      title: "Three counties, different plan menus",
      body: "The Villages spans Sumter County (32162, 32163), Marion County (32159), and Lake County. Because Medicare Advantage plans are filed by county, neighbors a few streets apart can have different plan options.",
    },
    {
      title: "Primary care and hospital checks first",
      body: "In The Villages, verifying whether your primary care group, specialists, and preferred hospitals (including UF Health and regional systems) stay in network for 2027 is step one before looking at extra benefits.",
    },
    {
      title: "Florida-licensed local advocacy",
      body: "Patrick Mackin IV holds an active resident Florida license (FL License #G275791, NPN 21729046) and stays in your corner all through 2027 and for life, not just during enrollment season.",
    },
  ],
  blocks: [
    {
      title: "Why county lines matter in The Villages",
      paragraphs: [
        "The Villages is unique in Florida because the community crosses three separate county boundaries: Sumter County, Marion County, and Lake County. Medicare Advantage availability, copays, over-the-counter allowances, and provider contracts are set at the county level, not by community name.",
        "Every review starts with your exact county and ZIP code, your primary care physician and specialists, your prescription list and preferred pharmacy, and whether you are relocating to Florida (Special Enrollment Period), turning 65 (Initial Enrollment Period), or reviewing 2027 changes.",
      ],
    },
    {
      title: "About your Florida-licensed broker",
      paragraphs: [
        "Vital Edge Insurance is operated by Patrick Mackin IV, an independent licensed Florida health insurance broker (NPN 21729046, FL License #G275791). You can verify Patrick's active Florida 0215 license and carrier appointments directly through the Florida Department of Financial Services link below.",
      ],
    },
    { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
  ],
  faqs: [
    {
      question: "Why do Medicare plans in The Villages vary between 32162, 32163, and 32159?",
      answer:
        "Because The Villages spans Sumter, Marion, and Lake counties, and Medicare Advantage plans are approved county by county. Checking your exact county and ZIP code ensures you compare only the plans available at your home address.",
    },
    {
      question: "Does moving to The Villages from another state open a Medicare Special Enrollment Period?",
      answer:
        "Yes. Permanently moving to a new county or state generally triggers a Special Enrollment Period so you can review local Florida Medicare Advantage, Part D, or Medigap options and verify Florida provider networks.",
    },
    {
      question: "How can I verify Patrick Mackin IV's Florida insurance license?",
      answer:
        "Patrick Mackin IV holds active Florida License #G275791 (NPN 21729046), publicly verifiable at any time on the Florida Department of Financial Services Licensee Search.",
    },
    {
      question: "Where can The Villages residents find free unbiased Medicare counseling?",
      answer:
        "Florida's SHINE program (Serving Health Insurance Needs of Elders) provides free, unbiased Medicare counseling statewide via shiphelp.org, alongside Medicare.gov and 1-800-MEDICARE.",
    },
  ],
  links: [
    { label: "Verify Patrick's Florida license (FL DFS)", href: "https://licenseesearch.fldfs.com/Licensee/2723002" },
    { label: "Florida Medicare Help", href: "/florida-medicare-help" },
    { label: "Medicare.gov", href: "https://www.medicare.gov" },
    { label: "Find SHINE via shiphelp.org", href: "https://www.shiphelp.org" },
    ...coreLinks,
  ],
};

const statePages: ResourcePage[] = [
  ["georgia", "Georgia", "Education for Georgia residents who want to review Medicare timing, networks, prescriptions, and county availability."],
  ["south-carolina", "South Carolina", "Plain-language Medicare guidance for South Carolina residents and families comparing coverage pathways."],
  ["north-carolina", "North Carolina", "Medicare education for North Carolina residents with attention to county, provider access, and prescription review."],
  ["texas", "Texas", "Texas Medicare guidance with a focus on county variation, provider networks, prescription coverage, and appointment-based review."],
  ["tennessee", "Tennessee", "Tennessee Medicare education for people reviewing doctors, pharmacies, timing, and local plan availability."],
  ["arizona", "Arizona", "Arizona Medicare guidance for retirees, caregivers, and workers approaching Medicare decisions."],
  ["washington", "Washington", "Washington Medicare education with attention to county-based availability, provider access, and prescription coverage."],
  ["pennsylvania", "Pennsylvania", "Pennsylvania Medicare guidance for timing, plan pathways, prescriptions, pharmacies, and local county differences."],
  ["ohio", "Ohio", "Ohio Medicare education for people comparing Original Medicare, Medicare Advantage, Medigap, and Part D basics."],
  ["michigan", "Michigan", "Michigan Medicare guidance focused on provider networks, prescriptions, enrollment timing, and county-level variation."],
  ["louisiana", "Louisiana", "Louisiana Medicare education for people who want clear next steps before plan-specific conversations."],
]
  // A state with a verified license record publishes a full authority page
  // instead, so drop its templated twin here to avoid a duplicate slug.
  .filter(([slugBase]) => !publishedStateSlugBases.includes(slugBase as string))
  .map(([slugBase, stateName, stateNote]) => ({
  slug: `${slugBase}-medicare-help`,
  eyebrow: `${stateName} Medicare help`,
  title: `${stateName} Medicare Help`,
  metaTitle: `${stateName} Medicare Help | Vital Edge Insurance`,
  description: `Licensed Medicare education for ${stateName} residents. Review timing, provider networks, prescriptions, pharmacies, and county-specific plan availability with Vital Edge Insurance.`,
  heroSubtitle: stateNote,
  leadCategory: "Medicare consumer review",
  audience: `${stateName} Medicare consumers and families`,
  primaryCtaLabel: `Request ${stateName} Medicare Guidance`,
  primaryCtaHref: `/contact?topic=medicare&state=${encodeURIComponent(stateName)}`,
  secondaryCtaLabel: "Medicare 101",
  secondaryCtaHref: "/medicare-101",
  serviceType: "State Medicare education",
  areaServed: stateName,
  cards: [
    { title: "County matters", body: `Plan availability, provider networks, benefits, and eligibility can vary by county within ${stateName}.` },
    { title: "Provider review", body: "Doctors, hospitals, referrals, prior authorization rules, and pharmacies should be reviewed before plan-specific decisions." },
    { title: "Appointment-based next steps", body: "Plan-specific Medicare Advantage or Part D conversations require appropriate appointment documentation." },
  ],
  blocks: [
    {
      title: `Medicare guidance in ${stateName}`,
      paragraphs: [
        `Vital Edge Insurance provides education-first Medicare guidance for ${stateName} residents who want to understand coverage paths before discussing plan-specific options.`,
        "A useful review starts with county, ZIP code, current coverage, doctors, prescriptions, pharmacies, budget preferences, and enrollment timing.",
      ],
    },
    { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
  ],
  faqs: [
    { question: `Does Medicare plan availability vary in ${stateName}?`, answer: "Yes. Plan availability, provider networks, benefits, and eligibility vary by county and individual circumstances." },
    { question: "Can I get plan-specific guidance right away?", answer: "General education can start anytime. Plan-specific Medicare Advantage or Part D discussions require appropriate appointment documentation." },
  ],
  links: coreLinks,
})) as ResourcePage[];

const localPages: ResourcePage[] = [
  ["jacksonville", "Jacksonville", "Jacksonville Medicare Help", "Local Medicare guidance based in Jacksonville with attention to doctors, hospitals, pharmacies, prescriptions, and appointment-based reviews."],
  ["duval-county", "Duval County", "Duval County Medicare Help", "Duval County Medicare education for provider network review, pharmacy access, prescriptions, and coverage timing."],
  ["st-johns-county", "St. Johns County", "St. Johns County Medicare Help", "St. Johns County Medicare guidance for families reviewing doctors, pharmacies, prescriptions, and county-specific availability."],
  ["mandarin", "Mandarin", "Mandarin Medicare Help", "Mandarin-area Medicare education from a Florida-headquartered licensed agent serving clients across 13 states and growing."],
  ["ponte-vedra", "Ponte Vedra", "Ponte Vedra Medicare Help", "Ponte Vedra Medicare education for provider access, prescription review, pharmacy preferences, and timing questions."],
  ["nocatee", "Nocatee", "Nocatee Medicare Help", "Nocatee Medicare guidance for people approaching 65, still working, or helping a family member compare coverage paths."],
].map(([slugBase, areaName, title, subtitle]) => ({
  slug: `${slugBase}-medicare-help`,
  eyebrow: `${areaName} Medicare help`,
  title,
  metaTitle: `${title} | Vital Edge Insurance Jacksonville`,
  description: `${title} from Vital Edge Insurance. Local guidance for provider-network review, prescriptions, pharmacies, enrollment timing, and appointment-based Medicare reviews.`,
  heroSubtitle: subtitle,
  leadCategory: "Medicare consumer review",
  audience: `${areaName} Medicare consumers and families`,
  primaryCtaLabel: `Request ${areaName} Medicare Guidance`,
  primaryCtaHref: `/contact?topic=medicare&area=${encodeURIComponent(areaName)}`,
  secondaryCtaLabel: "Medicare 101",
  secondaryCtaHref: "/medicare-101",
  serviceType: "Local Medicare education",
  areaServed: `${areaName}, Florida`,
  cards: [
    { title: "Local provider review", body: "Review doctors, hospitals, referrals, and network access before any plan-specific decision." },
    { title: "Prescriptions and pharmacies", body: "Prescription lists and pharmacy preferences are part of a practical Medicare review." },
    { title: "Appointment-based guidance", body: "Plan-specific Medicare Advantage or Part D guidance requires appropriate appointment documentation." },
  ],
  blocks: [
    {
      title: `${areaName} Medicare guidance`,
      paragraphs: [
        `Vital Edge Insurance provides local, education-first Medicare guidance for ${areaName} residents and families.`,
        "The review starts with coverage timing, county and ZIP code, current doctors, prescription needs, preferred pharmacies, and whether employer or retiree coverage affects the next step.",
      ],
    },
    { title: "Compliance note", paragraphs: [medicareDisclosure, tpmoDisclosure] },
  ],
  faqs: [
    { question: `Why does local Medicare review matter in ${areaName}?`, answer: "Provider networks, pharmacy access, and plan availability can vary by county, ZIP code, and individual circumstances." },
    { question: "Can a family member help with the review?", answer: "Yes. A family member can help organize information, but plan-specific discussions still require appropriate documentation and consent." },
  ],
  links: coreLinks,
})) as ResourcePage[];

const stateAuthorityPages = publishableStateAuthorityPages(coreLinks);

export const resourcePages: ResourcePage[] = [
  ...strategicPages,
  floridaPage,
  ...stateAuthorityPages,
  wisconsinPage,
  ...statePages,
  addLocalT65Guidance(theVillagesPage),
  ...localPages.map(addLocalT65Guidance),
];

export const resourcePageSlugs = resourcePages.map((page) => page.slug);

export function getResourcePage(slug: string) {
  return resourcePages.find((page) => page.slug === slug);
}
