import { HIRING_EMAIL } from "@/src/config/employer";
import { DAILY_SUMMARY_DEFAULT_TIME, EXPIRY_REMINDER_DEFAULT } from "@/src/config/policy";
import type {
  AccountSettings,
  Applicant,
  AppNotification,
  CompanyProfile,
  Job,
  JobStatus,
  TeamMember,
} from "@/lib/types";

const DESC =
  "Raipur Builder Pvt. Ltd. is hiring for this role at our Shankar Nagar, Raipur branch. The work covers site coordination, drawings and day-to-day construction across Raipur and Bhilai.";

export const EMPLOYER = {
  companyName: "Raipur Builder Pvt. Ltd.",
  email: HIRING_EMAIL,
  ownerName: "Rakesh Agrawal",
  avatarInitials: "RB",
  location: "Shankar Nagar, Raipur",
};

export const LOCATIONS = ["Raipur, Chhattisgarh", "Shankar Nagar, Raipur", "Bhilai", "Durg"];

export const COMPANY: CompanyProfile = {
  name: EMPLOYER.companyName,
  industry: "Construction",
  description:
    "Raipur Builder Pvt. Ltd. builds residential and commercial projects in Raipur, Chhattisgarh. We hire engineers, supervisors and site teams across Raipur and Bhilai.",
  workplaceLocation: EMPLOYER.location,
  workingHours: "9:00 AM – 6:00 PM",
  website: "https://www.raipurbuilder.in",
  linkedin: "https://www.linkedin.com/company/raipurbuilder",
  instagram: "https://www.instagram.com/raipurbuilder",
  logoInitials: EMPLOYER.avatarInitials,
  logoDataUrl: null,
};

export const SETTINGS: AccountSettings = {
  name: "Rakesh Agrawal",
  role: "Owner",
  email: EMPLOYER.email,
  phone: "+91 98XXX XXXXX",
  emailVerified: true,
  phoneVerified: true,
  companyName: "Raipur Builder Pvt. Ltd.",
  prefs: {
    newApplicant: { email: true, inApp: true },
    dailySummary: { email: true, sendAt: DAILY_SUMMARY_DEFAULT_TIME },
    whatsapp: { enabled: false, phone: "", verified: false },
    expiryReminders: { email: true, inApp: true, remindMe: EXPIRY_REMINDER_DEFAULT },
    productUpdates: { email: false, inApp: false },
    billing: { email: true, inApp: false },
  },
};

export const TEAM: TeamMember[] = [
  {
    id: "tm-owner",
    name: "Rakesh Agrawal",
    email: EMPLOYER.email,
    role: "Owner",
    status: "Active",
    initials: "RA",
    you: true,
  },
  {
    id: "tm-priya",
    name: "Priya Verma",
    email: "priya.verma@raipurbuilder.in",
    role: "Hiring manager",
    status: "Active",
    initials: "PV",
  },
  {
    id: "tm-arjun",
    name: "Arjun Sahu",
    email: "arjun.sahu@raipurbuilder.in",
    role: "Recruiter",
    status: "Active",
    initials: "AS",
  },
  {
    id: "tm-neha",
    name: "Neha Tiwari",
    email: "neha.tiwari@raipurbuilder.in",
    role: "Hiring manager",
    status: "Pending",
    initials: "NT",
  },
];

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1",
    title: "New applicant",
    body: "Nishan Kumar Mondal applied for Site Engineer (AR-001)",
    time: "5 min ago",
    unread: true,
    tone: "applicant",
  },
  {
    id: "n2",
    title: "Job approved",
    body: "Site Supervisor is now live on Around Jobs",
    time: "1 hr ago",
    unread: true,
    tone: "approved",
  },
  {
    id: "n3",
    title: "Job returned for correction",
    body: "Civil Engineer needs changes before it can go live",
    time: "3 hrs ago",
    unread: false,
    tone: "returned",
  },
  {
    id: "n4",
    title: "Job expiring soon",
    body: "Civil Engineer expires in 2 days",
    time: "Yesterday",
    unread: false,
    tone: "expiring",
  },
  {
    id: "n5",
    title: "New applicant",
    body: "Amit Patel applied for Civil Engineer",
    time: "2 days ago",
    unread: false,
    tone: "applicant",
  },
];

const SKILLS = ["AutoCAD", "Site supervision", "Safety", "Quantity surveying"];

function job(partial: Omit<Job, "description" | "skills" | "benefits" | "education" | "workArrangement" | "openings" | "experience" | "salaryType" | "monthlySalary"> & Partial<Job>): Job {
  return {
    description: DESC,
    skills: SKILLS,
    benefits: ["PF", "ESI"],
    education: "Any graduation",
    workArrangement: "On-site",
    openings: 1,
    experience: "1 – 3 years",
    salaryType: "Fixed salary",
    monthlySalary: 25000,
    ...partial,
  };
}

const BRANCH = "Shankar Nagar, Raipur";

const featured: Job[] = [
  job({
    id: "civil",
    code: "AR-006",
    title: "Civil Engineer",
    location: BRANCH,
    category: "Construction",
    employmentType: "Full-time",
    status: "active",
    views: 412,
    applicants: 18,
    postedOn: "2026-10-12",
    expiresOn: "2026-11-11",
  }),
  job({
    id: "architect",
    code: "AR-002",
    title: "Architect",
    location: BRANCH,
    category: "Construction",
    employmentType: "Full-time",
    status: "active",
    views: 198,
    applicants: 11,
    postedOn: "2026-10-09",
  }),
  job({
    id: "site-supervisor",
    code: "AR-003",
    title: "Site Supervisor",
    location: BRANCH,
    category: "Construction",
    employmentType: "Full-time",
    status: "paused",
    views: 230,
    applicants: 9,
    postedOn: "2026-10-08",
  }),
  job({
    id: "safety-officer",
    code: "AR-004",
    title: "Safety Officer",
    location: BRANCH,
    category: "Construction",
    employmentType: "Full-time",
    status: "returned",
    views: 76,
    applicants: 4,
    postedOn: "2026-10-05",
    returnedOn: "2026-10-27",
    salaryType: "Salary range",
    monthlySalary: 18000,
    listReason: "Salary range has no maximum",
    returnReasons: [
      { field: "Salary range", message: "Range has no maximum. Add an upper limit before resubmitting." },
    ],
  }),
  job({
    id: "quantity-surveyor",
    code: "AR-005",
    title: "Quantity Surveyor",
    location: BRANCH,
    category: "Construction",
    employmentType: "Full-time",
    status: "expired",
    views: 506,
    applicants: 23,
    postedOn: "2026-09-18",
    expiresOn: "2026-10-18",
  }),
  job({
    id: "site-engineer",
    code: "AR-001",
    title: "Site Engineer",
    location: "Raipur, Chhattisgarh",
    category: "Construction",
    employmentType: "Full-time",
    status: "active",
    views: 320,
    applicants: 15,
    postedOn: "2026-10-20",
    description:
      "Raipur Builder Pvt. Ltd. is hiring a Site Engineer to supervise residential construction in Raipur, Chhattisgarh. The role covers site coordination, drawings, contractor follow-up, and day-to-day quality and safety checks.",
    experience: "2 years – 5 years",
    salaryType: "Salary range",
    monthlySalary: 25000,
    salaryMax: 35000,
    openings: 2,
    skills: ["Site supervision", "AutoCAD", "Quantity estimation", "Safety"],
  }),
  job({
    id: "project-engineer",
    code: "AR-007",
    title: "Project Engineer",
    location: "Bhilai",
    category: "Construction",
    employmentType: "Part-time",
    status: "draft",
    views: 88,
    applicants: 6,
    postedOn: "2026-09-14",
  }),
  job({
    id: "structural-engineer",
    code: "AR-008",
    title: "Structural Engineer",
    location: BRANCH,
    category: "Construction",
    employmentType: "Full-time",
    status: "pending_review",
    views: 260,
    applicants: 10,
    postedOn: "2026-09-12",
    submittedOn: "2026-10-27",
  }),
  job({
    id: "billing-engineer",
    code: "AR-009",
    title: "Billing Engineer",
    location: BRANCH,
    category: "Construction",
    employmentType: "Full-time",
    status: "active",
    views: 184,
    applicants: 8,
    postedOn: "2026-09-10",
  }),
  job({
    id: "planning-engineer",
    code: "AR-010",
    title: "Planning Engineer",
    location: "Bhilai",
    category: "Construction",
    employmentType: "Full-time",
    status: "paused",
    views: 146,
    applicants: 7,
    postedOn: "2026-09-06",
  }),
];

const extraPlan: { status: JobStatus; count: number }[] = [
  { status: "active", count: 8 },
  { status: "draft", count: 3 },
  { status: "pending_review", count: 5 },
  { status: "returned", count: 2 },
  { status: "paused", count: 3 },
  { status: "expired", count: 13 },
  { status: "closed", count: 4 },
];

const extraTitles = [
  "Site Supervisor",
  "Civil Engineer",
  "Architect",
  "Site Engineer",
  "Safety Officer",
  "Quantity Surveyor",
  "Structural Engineer",
  "Project Engineer",
  "Billing Engineer",
  "Planning Engineer",
];

const extraLocations = [BRANCH, BRANCH, "Bhilai", BRANCH];
const extraCategories = ["Construction"];

const extras: Job[] = [];
let cursor = 0;
let day = 5;
for (const bucket of extraPlan) {
  for (let i = 0; i < bucket.count; i += 1) {
    const n = cursor;
    const title = extraTitles[n % extraTitles.length];
    const iso = new Date(Date.UTC(2026, 8, day)).toISOString().slice(0, 10);
    day = Math.max(1, day - 1);
    if (day === 1) day = 28;
    extras.push(
      job({
        id: `job-x-${n + 1}`,
        code: `AR-${String(11 + n).padStart(3, "0")}`,
        title,
        location: extraLocations[n % extraLocations.length],
        category: extraCategories[n % extraCategories.length],
        employmentType: n % 5 === 0 ? "Part-time" : "Full-time",
        status: bucket.status,
        views: 40 + ((n * 17) % 400),
        applicants: n % 12,
        postedOn: iso,
        listReason: bucket.status === "returned" ? (n % 2 === 0 ? "Job description too short" : "Wrong job category") : undefined,
        returnReasons:
          bucket.status === "returned"
            ? [{ field: n % 2 === 0 ? "Job description" : "Job category", message: n % 2 === 0 ? "Job description is too short." : "Wrong job category." }]
            : undefined,
        returnedOn: bucket.status === "returned" ? "2026-10-20" : undefined,
      }),
    );
    cursor += 1;
  }
}

const returnedExtras = extras.filter((item) => item.status === "returned");
if (returnedExtras[0]) {
  returnedExtras[0].title = "Site Supervisor";
  returnedExtras[0].category = "Construction";
  returnedExtras[0].location = BRANCH;
  returnedExtras[0].listReason = "Job description too short";
  returnedExtras[0].returnReasons = [
    { field: "Job description", message: "Job description is too short." },
  ];
}
if (returnedExtras[1]) {
  returnedExtras[1].title = "Safety Officer";
  returnedExtras[1].category = "Construction";
  returnedExtras[1].employmentType = "Part-time";
  returnedExtras[1].location = "Bhilai";
  returnedExtras[1].listReason = "Wrong job category";
  returnedExtras[1].returnReasons = [
    { field: "Job category", message: "Wrong job category." },
  ];
}

const siteEngineerJob = featured.find((item) => item.id === "site-engineer");
const otherFeatured = featured.filter((item) => item.id !== "site-engineer");
export const JOBS: Job[] = [...(siteEngineerJob ? [siteEngineerJob] : []), ...otherFeatured, ...extras];

export const DASHBOARD_ACTIVE: Pick<Job, "id" | "title" | "employmentType" | "location" | "views" | "applicants" | "status">[] = [
  { id: "civil", title: "Civil Engineer", employmentType: "Full-time", location: BRANCH, views: 412, applicants: 18, status: "active" },
  { id: "architect", title: "Architect", employmentType: "Full-time", location: BRANCH, views: 198, applicants: 11, status: "active" },
];

const amitDetail: Applicant["detail"] = {
  about:
    "Passionate UI/UX designer with a strong interest in building user-friendly digital products. Experienced in designing responsive web and mobile interfaces, creating design systems and collaborating with development teams. Eager to contribute to meaningful products and grow as a designer.",
  skills: ["UI Design", "UX Research", "Figma", "User Flows", "Wireframing", "Prototyping", "HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  experienceItems: [
    {
      title: "Site Engineer",
      org: "Nable Invent Solutions · Internship",
      dates: "Apr 2023 – Aug 2023 (5 months)",
      description: "Worked on web and mobile design projects, created wireframes, high-fidelity designs and collaborated with the development team.",
    },
    {
      title: "Frontend Developer",
      org: "CredoHire · Internship",
      dates: "Aug 2023 – Sep 2023 (2 months)",
      description: "Worked on front end development using React, Tailwind and Next.js.",
    },
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Pt. Ravishankar Shukla University, Raipur",
    dates: "2020 – 2023",
  },
  employmentPreference: "Full-time",
  noticePeriod: "30 days",
  source: "Direct Apply",
  links: [
    { label: "behance.net/amitsharma", href: "https://behance.net/amitsharma" },
    { label: "dribbble.com/amitsharma", href: "https://dribbble.com/amitsharma" },
  ],
  resume: {
    fileName: "Amit_Sharma_Resume.pdf",
    pages: [
      {
        heading: "Amit Sharma",
        body: "Site Engineer\n+91 98765 43210 · amitsharma@email.com · Raipur, Chhattisgarh · behance.net/amitsharma\n\nPROFILE SUMMARY\nPassionate UI/UX designer with 2+ years of experience in creating user-centered digital products. Skilled in designing responsive web and mobile interfaces, building design systems and collaborating with development teams. Eager to contribute to meaningful products and grow as a designer.\n\nSKILLS\nUI Design, UX Research, Figma, User Flows, Wireframing, Prototyping, HTML, CSS, JavaScript, React, Tailwind CSS\n\nWORK EXPERIENCE\nUI/UX Designer — Nable Invent Solutions · Internship\nApr 2023 – Aug 2023 (5 months)\nWorked on web and mobile design projects, created wireframes, high-fidelity designs and collaborated with the development team.",
      },
      {
        heading: "Work experience",
        body: "Frontend Developer — CredoHire · Internship\nAug 2023 – Sep 2023 (2 months)\nWorked on front end development using React, Tailwind and Next.js.",
      },
      {
        heading: "Education",
        body: "Bachelor of Computer Applications (BCA)\nPt. Ravishankar Shukla University, Raipur\n2020 – 2023",
      },
    ],
  },
};

function applicant(partial: Applicant): Applicant {
  return partial;
}

const nishanDetail: Applicant["detail"] = {
  about:
    "Site engineer with three years on residential projects in Raipur. Comfortable with drawings, contractor coordination, and daily quality and safety checks.",
  skills: ["Site supervision", "AutoCAD", "Quantity estimation", "Safety compliance", "BOQ"],
  experienceItems: [
    {
      title: "Site Engineer",
      org: "Shree Constructions · Raipur",
      dates: "Jan 2023 – Present (3 years)",
      description: "Supervised residential blocks, tracked daily progress against drawings, and coordinated contractors on active sites.",
    },
  ],
  education: {
    degree: "Diploma in Civil Engineering",
    school: "Govt. Polytechnic, Raipur",
    dates: "2018 – 2021",
  },
  employmentPreference: "Full-time",
  noticePeriod: "30 days",
  source: "Direct Apply",
  links: [],
  resume: {
    fileName: "Nishan_Kumar_Mondal_Resume.pdf",
    pages: [
      {
        heading: "Nishan Kumar Mondal",
        body: "Site Engineer\n+91 98900 18005 · nishan.mondal@email.com · Raipur, Chhattisgarh\n\nPROFILE\nSite engineer with 3 years on residential projects in Raipur. Coordinates contractors, checks work against drawings, and keeps daily safety records.\n\nSKILLS\nSite supervision, AutoCAD, Quantity estimation, Safety compliance, BOQ",
      },
    ],
  },
};

const named: Applicant[] = [
  applicant({
    id: "nishan-kumar-mondal",
    name: "Nishan Kumar Mondal",
    initials: "NM",
    jobId: "site-engineer",
    jobTitle: "Site Engineer",
    status: "Applied",
    appliedOn: "2026-12-10",
    experience: "3 yrs",
    location: "Raipur, Chhattisgarh",
    phone: "+91 98900 18005",
    email: "nishan.mondal@email.com",
    avatarTone: "blue",
    highlightNew: true,
    notes: [],
    detail: nishanDetail,
  }),
  applicant({
    id: "amit-sharma",
    name: "Amit Sharma",
    initials: "N",
    jobId: "site-supervisor",
    jobTitle: "Site Supervisor",
    status: "Applied",
    appliedOn: "2026-10-14",
    experience: "2–3 years",
    location: "Raipur, Chhattisgarh",
    phone: "+91 98765 43210",
    email: "amit.sharma@email.com",
    avatarTone: "blue",
    highlightNew: true,
    notes: [{ id: "note-1", author: "You", at: "2026-10-27", text: "Strong portfolio. Ask about site drawings." }],
    detail: amitDetail,
  }),
  applicant({
    id: "priya-verma",
    name: "Priya Verma",
    initials: "PV",
    jobId: "architect",
    jobTitle: "Architect",
    status: "Applied",
    appliedOn: "2026-10-27",
    experience: "3 yrs",
    location: "Raipur",
    phone: "+91 9811111111",
    email: "priya.verma@email.com",
    avatarTone: "blue",
    highlightNew: true,
    notes: [],
  }),
  applicant({
    id: "amit-patel",
    name: "Amit Patel",
    initials: "AP",
    jobId: "civil",
    jobTitle: "Civil Engineer",
    status: "Interviewing",
    appliedOn: "2026-10-25",
    experience: "4 yrs",
    location: "Raipur",
    phone: "+91 9822222222",
    email: "amit.patel@email.com",
    avatarTone: "orange",
    highlightNew: true,
    notes: [],
  }),
  applicant({
    id: "aarti-sahu",
    name: "Aarti Sahu",
    initials: "AS",
    jobId: "site-supervisor",
    jobTitle: "Site Supervisor",
    status: "Viewed",
    appliedOn: "2026-10-26",
    experience: "2 yrs",
    location: "Shankar Nagar",
    phone: "+91 9844444444",
    email: "aarti.sahu@email.com",
    avatarTone: "blue",
    notes: [{ id: "note-a", author: "You", at: "2026-10-27", text: "Speaks Hindi & Chhattisgarhi, ok with weekend shifts." }],
  }),
  applicant({
    id: "rohit-verma",
    name: "Rohit Verma",
    initials: "RV",
    jobId: "site-supervisor",
    jobTitle: "Site Supervisor",
    status: "Shortlisted",
    appliedOn: "2026-10-20",
    experience: "Fresher",
    location: "Telibandha",
    phone: "+91 9855555555",
    email: "rohit.verma@email.com",
    avatarTone: "orange",
    notes: [],
  }),
  applicant({
    id: "neha-patel",
    name: "Neha Patel",
    initials: "NP",
    jobId: "site-supervisor",
    jobTitle: "Site Supervisor",
    status: "Interviewing",
    appliedOn: "2026-10-18",
    experience: "3 yrs",
    location: "Shankar Nagar",
    phone: "+91 9866666666",
    email: "neha.patel@email.com",
    avatarTone: "purple",
    notes: [],
  }),
  applicant({
    id: "imran-khan",
    name: "Imran Khan",
    initials: "IK",
    jobId: "site-supervisor",
    jobTitle: "Site Supervisor",
    status: "Hired",
    appliedOn: "2026-10-12",
    experience: "1 yr",
    location: "Tatibandh",
    phone: "+91 9877777777",
    email: "imran.khan@email.com",
    avatarTone: "green",
    notes: [],
  }),
  applicant({
    id: "pooja-yadav",
    name: "Pooja Yadav",
    initials: "PY",
    jobId: "site-supervisor",
    jobTitle: "Site Supervisor",
    status: "Rejected",
    appliedOn: "2026-10-10",
    experience: "Fresher",
    location: "Mowa",
    phone: "+91 9888888888",
    email: "pooja.yadav@email.com",
    avatarTone: "pink",
    notes: [],
  }),
  applicant({
    id: "sana-dewangan",
    name: "Sana Dewangan",
    initials: "SD",
    jobId: "site-supervisor",
    jobTitle: "Site Supervisor",
    status: "Withdrawn",
    appliedOn: "2026-10-08",
    experience: "2 yrs",
    location: "Raipur, Chhattisgarh",
    phone: "+91 9891112233",
    email: "sana.dewangan@email.com",
    avatarTone: "pink",
    notes: [],
  }),
];

const statusFill: Applicant["status"][] = [
  ...Array.from({ length: 6 }, () => "Applied" as const),
  ...Array.from({ length: 3 }, () => "Viewed" as const),
  ...Array.from({ length: 8 }, () => "Shortlisted" as const),
  ...Array.from({ length: 6 }, () => "Interviewing" as const),
  ...Array.from({ length: 3 }, () => "Hired" as const),
  ...Array.from({ length: 11 }, () => "Rejected" as const),
  ...Array.from({ length: 2 }, () => "Withdrawn" as const),
];

const firstNames = ["Anjali", "Vikram", "Sana", "Karan", "Meera", "Arjun", "Divya", "Harsh", "Nisha", "Ravi"];
const lastNames = ["Sahu", "Verma", "Patel", "Khan", "Yadav", "Dewangan", "Joshi", "Naidu"];

const filled: Applicant[] = statusFill.map((status, i) => {
  const name = `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`;
  return {
    id: `app-${i + 1}`,
    name,
    initials: `${name[0]}${lastNames[i % lastNames.length][0]}`,
    jobId: JOBS[i % JOBS.length].id,
    jobTitle: JOBS[i % JOBS.length].title,
    status,
    appliedOn: `2026-09-${String((i % 27) + 1).padStart(2, "0")}`,
    experience: i % 3 === 0 ? "Fresher" : `${(i % 5) + 1} yrs`,
    location: ["Shankar Nagar", "Raipur", "Bhilai", "Durg"][i % 4],
    phone: `+91 90000${String(10000 + i).slice(-5)}`,
    email: `candidate${i + 1}@email.com`,
    avatarTone: (["blue", "orange", "green", "purple", "pink"] as const)[i % 5],
    notes: [],
  };
});

export const APPLICANTS: Applicant[] = [...named, ...filled];

export const INDUSTRIES = [
  "Construction",
  "Engineering",
  "Manufacturing",
  "Other",
];

export const CATEGORIES = ["Construction", "Engineering", "Safety"];

export const BENEFITS = [
  "PF",
  "ESI",
  "Health insurance",
  "Performance bonus",
  "Incentives",
  "Flexible timing",
  "Work from home allowance",
  "Other",
];

export const DOCUMENT_OPTIONS = [
  { id: "gst", label: "GST certificate" },
  { id: "pan", label: "Company PAN card" },
  { id: "cin", label: "CIN / government registration certificate" },
  { id: "shop", label: "Shop & Establishment licence" },
  { id: "fssai", label: "FSSAI licence (food businesses)" },
  { id: "other", label: "Other government business document (manual review)" },
] as const;
