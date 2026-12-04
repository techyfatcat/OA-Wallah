// ─────────────────────────────────────────────────────────────
// PLACEHOLDER CONTENT — replace with real Chitkara batch '27 data
// (reuse the Offerly dataset for companies, JDs and calendar).
// ─────────────────────────────────────────────────────────────

export const PRICE_LABEL = "₹500";

export const companies: string[] = [
  "Amazon", "Microsoft", "Google", "Adobe", "Accenture", "Cognizant",
  "Infosys", "TCS", "Wipro", "Capgemini", "Deloitte", "Goldman Sachs",
  "Oracle", "Salesforce", "Atlassian", "Flipkart", "Zomato", "Swiggy",
  "PhonePe", "Paytm", "Razorpay", "Cisco", "Intel", "Samsung",
];

export type Feature = {
  id: string;
  group: "Employability" | "Company OAs" | "Interviews" | "Company data";
  title: string;
  blurb: string;
  tag?: string;
};

export const featureGroups = [
  "All",
  "Employability",
  "Company OAs",
  "Interviews",
  "Company data",
] as const;

export const features: Feature[] = [
  {
    id: "emp-bank",
    group: "Employability",
    title: "Employability test question bank",
    blurb: "Aptitude, reasoning and verbal questions arranged the way the university test asks them.",
    tag: "Core",
  },
  {
    id: "mocks",
    group: "Employability",
    title: "Timed mock tests",
    blurb: "Full-length mocks with the same timing and sections, so test day feels familiar.",
    tag: "Core",
  },
  {
    id: "oa",
    group: "Company OAs",
    title: "Company-wise OA questions",
    blurb: "Previously asked online assessment questions, grouped by the company that asked them.",
    tag: "Hot",
  },
  {
    id: "topics",
    group: "Company OAs",
    title: "Important topics per company",
    blurb: "See which topics each company leans on, so you study what gets asked first.",
  },
  {
    id: "iv",
    group: "Interviews",
    title: "Interview questions",
    blurb: "Technical and HR questions reported for each company, with what to expect in each round.",
    tag: "Hot",
  },
  {
    id: "tips",
    group: "Interviews",
    title: "Preparation tips",
    blurb: "Short, practical advice on how to prepare for each stage, from OA to final round.",
  },
  {
    id: "jd",
    group: "Company data",
    title: "Job descriptions",
    blurb: "JDs for every company that visited for batch ’27: roles, skills and eligibility.",
  },
  {
    id: "cal",
    group: "Company data",
    title: "Company calendar",
    blurb: "Know who is coming and when, so your prep matches the drive schedule.",
  },
];

export const steps = [
  {
    art: "jd",
    title: "Know the company.",
    body: "Open its JD, drive date and the topics it asks about. Decide what to study before you start.",
  },
  {
    art: "oa",
    title: "Practice its OA.",
    body: "Work through questions previously asked by that company, not random problem sets.",
  },
  {
    art: "mocks",
    title: "Test yourself.",
    body: "Take timed mocks and the employability question bank to find the gaps.",
  },
  {
    art: "iv",
    title: "Walk in ready.",
    body: "Use interview questions and tips for each round, then show up for the drive.",
  },
];

export const faqs = [
  {
    q: "Who is this for?",
    a: "Chitkara University students preparing for placement season, especially batch ’27 and ’28.",
  },
  {
    q: "Is ₹500 a one-time payment?",
    a: "Yes. One payment gives you access to everything listed on this page.",
  },
  {
    q: "Where does the data come from?",
    a: "Company, JD and calendar data comes from our batch ’27 placement dataset. Questions come from students who gave those assessments.",
  },
];
