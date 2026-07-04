// Meridian OS — Board Module Mock Data

export const COMPANY_NAME = "Arclight Ventures";

export type BoardMember = {
  id: string;
  name: string;
  initials: string;
  role: string;
  affiliation: string;
  email: string;
  permissions: "Full Access" | "Observer" | "Limited";
  avatarColor: string;
};

export const BOARD_MEMBERS: BoardMember[] = [
  { id: "bm1", name: "Sarah Chen",      initials: "SC", role: "Founder & CEO",        affiliation: "Arclight Ventures", email: "sarah@arclight.co",    permissions: "Full Access", avatarColor: "#4F46E5" },
  { id: "bm2", name: "Marcus Alvarez",  initials: "MA", role: "Partner",              affiliation: "Sequoia Capital",   email: "marcus@sequoia.com",   permissions: "Full Access", avatarColor: "#0EA5E9" },
  { id: "bm3", name: "Priya Nair",      initials: "PN", role: "Partner",              affiliation: "Andreessen Horowitz",email: "priya@a16z.com",      permissions: "Full Access", avatarColor: "#10B981" },
  { id: "bm4", name: "James Whitfield", initials: "JW", role: "Independent Director", affiliation: "ex-Stripe",         email: "james@whitfield.io",   permissions: "Full Access", avatarColor: "#F59E0B" },
  { id: "bm5", name: "Lin Zhao",        initials: "LZ", role: "Observer",             affiliation: "Lightspeed",        email: "lin@lightspeed.vc",    permissions: "Observer",    avatarColor: "#EC4899" },
];

export type RSVPStatus = "accepted" | "declined" | "pending";
export type MeetingStatus = "Upcoming" | "Completed" | "Draft";

export type AgendaItem = {
  id: string;
  order: number;
  title: string;
  duration: number; // minutes
  presenter: string;
  notes: string;
};

export type Material = {
  id: string;
  name: string;
  type: "PDF" | "XLSX" | "PPTX" | "DOCX";
  uploadedAt: string;
  version: string;
  viewedBy: string[];
  size: string;
};

export type Resolution = {
  id: string;
  meetingId: string;
  title: string;
  status: "Draft" | "Pending Signatures" | "Executed";
  text: string;
  signers: { memberId: string; signed: boolean; signedAt?: string }[];
  createdAt: string;
};

export type Meeting = {
  id: string;
  title: string;
  date: string;
  time: string;
  status: MeetingStatus;
  rsvps: { memberId: string; status: RSVPStatus }[];
  agenda: AgendaItem[];
  materials: Material[];
  minutesDraft: string;
  resolutionIds: string[];
  docCount: number;
};

export const RESOLUTIONS: Resolution[] = [
  {
    id: "res1",
    meetingId: "m2",
    title: "Authorization of Q2 Option Pool Refresh (500K shares)",
    status: "Executed",
    text: "RESOLVED, that the Board hereby authorizes an increase of the Company's equity incentive pool by 500,000 shares of Common Stock, effective as of April 10, 2025, subject to stockholder approval at the next annual meeting.",
    signers: [
      { memberId: "bm1", signed: true,  signedAt: "Apr 12, 2025" },
      { memberId: "bm2", signed: true,  signedAt: "Apr 13, 2025" },
      { memberId: "bm3", signed: true,  signedAt: "Apr 13, 2025" },
      { memberId: "bm4", signed: true,  signedAt: "Apr 14, 2025" },
    ],
    createdAt: "Apr 10, 2025",
  },
  {
    id: "res2",
    meetingId: "m2",
    title: "Approval of Series A Term Sheet — Sequoia Capital",
    status: "Executed",
    text: "RESOLVED, that the Board hereby approves and authorizes the Company to enter into the Series A Preferred Stock financing as described in the term sheet dated March 28, 2025 with Sequoia Capital, in the aggregate amount of $12,000,000.",
    signers: [
      { memberId: "bm1", signed: true,  signedAt: "Apr 12, 2025" },
      { memberId: "bm2", signed: true,  signedAt: "Apr 12, 2025" },
      { memberId: "bm3", signed: true,  signedAt: "Apr 14, 2025" },
      { memberId: "bm4", signed: true,  signedAt: "Apr 15, 2025" },
    ],
    createdAt: "Apr 10, 2025",
  },
  {
    id: "res3",
    meetingId: "m1",
    title: "Appointment of James Whitfield as Independent Director",
    status: "Executed",
    text: "RESOLVED, that James Whitfield is hereby appointed as an Independent Director of the Company, effective June 1, 2025, to serve until the next annual meeting of stockholders.",
    signers: [
      { memberId: "bm1", signed: true,  signedAt: "Jun 5, 2025" },
      { memberId: "bm2", signed: true,  signedAt: "Jun 5, 2025" },
      { memberId: "bm3", signed: true,  signedAt: "Jun 6, 2025" },
      { memberId: "bm4", signed: true,  signedAt: "Jun 7, 2025" },
    ],
    createdAt: "Jun 3, 2025",
  },
  {
    id: "res4",
    meetingId: "m1",
    title: "Authorization of Strategic Pivot to Enterprise GTM",
    status: "Pending Signatures",
    text: "RESOLVED, that the Board hereby approves the Company's revised go-to-market strategy, transitioning primary focus to enterprise customers, as presented by management in the Q2 Board Meeting on June 18, 2025.",
    signers: [
      { memberId: "bm1", signed: true,  signedAt: "Jun 20, 2025" },
      { memberId: "bm2", signed: true,  signedAt: "Jun 21, 2025" },
      { memberId: "bm3", signed: false },
      { memberId: "bm4", signed: false },
    ],
    createdAt: "Jun 18, 2025",
  },
  {
    id: "res5",
    meetingId: "upcoming",
    title: "Approval of FY2026 Annual Budget",
    status: "Draft",
    text: "RESOLVED, that the Board hereby approves the Company's proposed budget for the fiscal year ending December 31, 2026, as presented in the materials circulated prior to the July 2025 Board Meeting.",
    signers: [
      { memberId: "bm1", signed: false },
      { memberId: "bm2", signed: false },
      { memberId: "bm3", signed: false },
      { memberId: "bm4", signed: false },
    ],
    createdAt: "Jul 1, 2025",
  },
];

export const MEETINGS: Meeting[] = [
  {
    id: "upcoming",
    title: "Q3 Board Meeting",
    date: "Jul 18, 2025",
    time: "10:00 AM – 12:30 PM PT",
    status: "Upcoming",
    docCount: 3,
    rsvps: [
      { memberId: "bm1", status: "accepted" },
      { memberId: "bm2", status: "accepted" },
      { memberId: "bm3", status: "accepted" },
      { memberId: "bm4", status: "pending" },
      { memberId: "bm5", status: "pending" },
    ],
    agenda: [
      { id: "a1", order: 1, title: "Call to Order & Quorum Confirmation",     duration: 5,  presenter: "Sarah Chen",    notes: "Verify quorum and formal opening." },
      { id: "a2", order: 2, title: "Q2 Financial Review & KPI Dashboard",     duration: 30, presenter: "Sarah Chen",    notes: "ARR, burn rate, runway update. MRR grew 22% QoQ. Churn at 1.8%." },
      { id: "a3", order: 3, title: "Series B Roadmap & Investor Pipeline",    duration: 25, presenter: "Marcus Alvarez", notes: "Target close date Q4 2025. Reviewing term sheets from 3 leads." },
      { id: "a4", order: 4, title: "Product Strategy: Enterprise GTM Update", duration: 20, presenter: "Sarah Chen",    notes: "Pipeline up 3x from last quarter after pivot decision." },
      { id: "a5", order: 5, title: "FY2026 Budget Approval",                  duration: 20, presenter: "Sarah Chen",    notes: "Proposed $18M budget. Headcount plan for 35 → 60." },
      { id: "a6", order: 6, title: "Open Discussion & Action Items",           duration: 10, presenter: "James Whitfield",notes: "Any other business from directors." },
    ],
    materials: [
      { id: "mat1", name: "Q3 Board Deck",            type: "PPTX", uploadedAt: "Jul 15, 2025", version: "v2", viewedBy: ["SC", "MA", "PN"], size: "4.2 MB" },
      { id: "mat2", name: "Q2 Financials & KPIs",     type: "XLSX", uploadedAt: "Jul 14, 2025", version: "v1", viewedBy: ["SC", "MA"],       size: "1.1 MB" },
      { id: "mat3", name: "Series B Deck Draft",      type: "PDF",  uploadedAt: "Jul 13, 2025", version: "v3", viewedBy: ["SC"],             size: "2.8 MB" },
    ],
    minutesDraft: "",
    resolutionIds: ["res5"],
  },
  {
    id: "m1",
    title: "Q2 Board Meeting",
    date: "Jun 18, 2025",
    time: "10:00 AM – 12:00 PM PT",
    status: "Completed",
    docCount: 4,
    rsvps: [
      { memberId: "bm1", status: "accepted" },
      { memberId: "bm2", status: "accepted" },
      { memberId: "bm3", status: "accepted" },
      { memberId: "bm4", status: "accepted" },
      { memberId: "bm5", status: "declined" },
    ],
    agenda: [
      { id: "b1", order: 1, title: "Call to Order",                    duration: 5,  presenter: "Sarah Chen",     notes: "" },
      { id: "b2", order: 2, title: "Q1 Financial & Metrics Review",    duration: 30, presenter: "Sarah Chen",     notes: "ARR $2.4M, burn $340K/mo, 14 months runway." },
      { id: "b3", order: 3, title: "Strategic Pivot Discussion",        duration: 25, presenter: "Sarah Chen",     notes: "Evaluated SMB vs. enterprise focus. Board approved enterprise GTM." },
      { id: "b4", order: 4, title: "Director Appointment",              duration: 10, presenter: "Marcus Alvarez", notes: "James Whitfield appointed as Independent Director." },
      { id: "b5", order: 5, title: "Option Pool & Comp Review",         duration: 15, presenter: "Sarah Chen",     notes: "Refreshed pool by 500K shares." },
    ],
    materials: [
      { id: "mat4", name: "Q2 Board Deck",        type: "PPTX", uploadedAt: "Jun 16, 2025", version: "v3", viewedBy: ["SC", "MA", "PN", "JW"], size: "5.1 MB" },
      { id: "mat5", name: "Q1 Financials",         type: "XLSX", uploadedAt: "Jun 15, 2025", version: "v2", viewedBy: ["SC", "MA", "PN"],       size: "980 KB" },
      { id: "mat6", name: "Option Pool Analysis",  type: "PDF",  uploadedAt: "Jun 14, 2025", version: "v1", viewedBy: ["SC", "MA"],             size: "450 KB" },
      { id: "mat7", name: "Strategic Pivot Brief", type: "DOCX", uploadedAt: "Jun 13, 2025", version: "v2", viewedBy: ["SC", "MA", "PN", "JW"], size: "210 KB" },
    ],
    minutesDraft: `**Discussion**\nThe board opened with a review of Q1 financials, noting ARR of $2.4M and a burn rate of $340K/month providing 14 months of runway. Management presented two strategic paths: continuing with the SMB motion vs. pivoting to enterprise. After extended discussion, the board unanimously endorsed the enterprise GTM pivot.\n\n**Decisions**\n- Approved the enterprise go-to-market strategy effective immediately.\n- Appointed James Whitfield as Independent Director.\n- Authorized refresh of option pool by 500,000 shares.\n\n**Action Items**\n- Sarah Chen to present updated enterprise pipeline at Q3 meeting.\n- Marcus Alvarez to circulate Series B term sheet for review by July 1.\n- James Whitfield to complete onboarding materials by June 30.`,
    resolutionIds: ["res3", "res4"],
  },
  {
    id: "m2",
    title: "Q1 Board Meeting",
    date: "Apr 10, 2025",
    time: "9:00 AM – 11:00 AM PT",
    status: "Completed",
    docCount: 3,
    rsvps: [
      { memberId: "bm1", status: "accepted" },
      { memberId: "bm2", status: "accepted" },
      { memberId: "bm3", status: "accepted" },
      { memberId: "bm4", status: "declined" },
      { memberId: "bm5", status: "accepted" },
    ],
    agenda: [
      { id: "c1", order: 1, title: "Call to Order",                  duration: 5,  presenter: "Sarah Chen",    notes: "" },
      { id: "c2", order: 2, title: "2024 Annual Review",             duration: 35, presenter: "Sarah Chen",    notes: "ARR $1.8M. Closed $12M Series A in March." },
      { id: "c3", order: 3, title: "Series A Closing & Cap Table",   duration: 20, presenter: "Marcus Alvarez", notes: "Sequoia led at $60M post. a16z joined." },
      { id: "c4", order: 4, title: "Hiring Plan & Option Pool",      duration: 15, presenter: "Sarah Chen",    notes: "Refresh 500K shares. Plan to hire 12 in H1." },
    ],
    materials: [
      { id: "mat8", name: "Q1 Board Deck",       type: "PPTX", uploadedAt: "Apr 8, 2025", version: "v1", viewedBy: ["SC", "MA", "PN", "LZ"], size: "3.9 MB" },
      { id: "mat9", name: "Annual Financials",    type: "XLSX", uploadedAt: "Apr 7, 2025", version: "v2", viewedBy: ["SC", "MA"],             size: "1.3 MB" },
      { id: "mat10","name":"Series A Cap Table",  type: "PDF",  uploadedAt: "Apr 6, 2025", version: "v1", viewedBy: ["SC", "MA", "PN"],       size: "680 KB" },
    ],
    minutesDraft: `**Discussion**\nBoard convened to review 2024 annual results and celebrate the closing of the $12M Series A led by Sequoia Capital with participation from a16z. Management noted strong ARR growth and solid NRR of 118%.\n\n**Decisions**\n- Authorized Series A preferred stock issuance.\n- Approved 500K option pool refresh.\n- Approved H1 hiring plan of 12 new team members.\n\n**Action Items**\n- Sarah Chen to update cap table model by April 20.\n- Marcus Alvarez to introduce key Sequoia portfolio companies.\n- Lin Zhao to provide competitive landscape research by May 1.`,
    resolutionIds: ["res1", "res2"],
  },
  {
    id: "m3",
    title: "Special Meeting — Financing",
    date: "Jan 22, 2025",
    time: "2:00 PM – 3:30 PM PT",
    status: "Completed",
    docCount: 2,
    rsvps: [
      { memberId: "bm1", status: "accepted" },
      { memberId: "bm2", status: "accepted" },
      { memberId: "bm3", status: "pending" },
      { memberId: "bm4", status: "declined" },
      { memberId: "bm5", status: "declined" },
    ],
    agenda: [
      { id: "d1", order: 1, title: "Term Sheet Review — Sequoia",   duration: 40, presenter: "Marcus Alvarez", notes: "Reviewed all terms including liquidation preferences." },
      { id: "d2", order: 2, title: "Legal & Closing Timeline",       duration: 20, presenter: "Sarah Chen",    notes: "Target close March 2025." },
      { id: "d3", order: 3, title: "Vote on Authorization",          duration: 10, presenter: "Sarah Chen",    notes: "Board unanimously approved." },
    ],
    materials: [
      { id: "mat11","name":"Series A Term Sheet", type: "PDF",  uploadedAt: "Jan 20, 2025", version: "v2", viewedBy: ["SC", "MA"],       size: "320 KB" },
      { id: "mat12","name":"Legal Summary Memo",  type: "DOCX", uploadedAt: "Jan 19, 2025", version: "v1", viewedBy: ["SC", "MA", "PN"], size: "180 KB" },
    ],
    minutesDraft: `**Discussion**\nSpecial meeting convened to review and vote on the Series A term sheet presented by Sequoia Capital.\n\n**Decisions**\n- Board unanimously authorized management to proceed with Series A financing on the terms outlined.\n\n**Action Items**\n- Sarah Chen to engage Wilson Sonsini for closing.\n- Marcus Alvarez to coordinate investor diligence requests.`,
    resolutionIds: [],
  },
];

export const ACTIVITY_FEED = [
  { id: "act1", text: "Resolution approved: Q2 option pool refresh (500K shares)",     time: "3 days ago",    icon: "check-circle" },
  { id: "act2", text: "Agenda published for Jul 18 board meeting",                      time: "2 days ago",    icon: "calendar" },
  { id: "act3", text: "Marcus Alvarez viewed the Q3 board deck",                        time: "1 day ago",     icon: "eye" },
  { id: "act4", text: "New material uploaded: Series B Deck Draft (v3)",                time: "18 hours ago",  icon: "upload" },
  { id: "act5", text: "Priya Nair accepted RSVP for Jul 18 meeting",                   time: "4 hours ago",   icon: "user-check" },
];

export const OPEN_ITEMS = [
  { id: "oi1", title: "Share Series B pipeline update with board",  owner: "SC", dueDate: "Jul 10, 2025", status: "Open" },
  { id: "oi2", title: "Finalize FY2026 budget model",               owner: "SC", dueDate: "Jul 15, 2025", status: "Open" },
  { id: "oi3", title: "Circulate enterprise GTM one-pager",         owner: "MA", dueDate: "Jul 8, 2025",  status: "Open" },
  { id: "oi4", title: "Competitive landscape research",             owner: "LZ", dueDate: "Jun 30, 2025", status: "Done" },
];

// ── Voting ────────────────────────────────────────────────────────────────────

export type VoteOption = { id: string; label: string };
export type VoteBallotStyle = "anonymous" | "open";
export type VoteStatus = "Open" | "Closed";
export type VoteType = "yes-no-abstain" | "multi-option";

export type CastVote = {
  memberId: string;
  optionId: string | null; // null = not yet voted
  votedAt?: string;
};

export type Vote = {
  id: string;
  title: string;
  description: string;
  type: VoteType;
  options: VoteOption[];
  ballotStyle: VoteBallotStyle;
  eligibleMemberIds: string[];
  status: VoteStatus;
  closingDate: string;
  closingTime: string;
  createdAt: string;
  votes: CastVote[];
};

export const VOTES: Vote[] = [
  {
    id: "v1",
    title: "Approve hiring budget increase for H2",
    description:
      "Management is requesting an additional $420K in hiring budget for H2 to accelerate enterprise GTM — 2 senior AEs and 1 solutions engineer. This is above the approved FY2026 budget.",
    type: "yes-no-abstain",
    options: [
      { id: "yes",     label: "Yes — Approve" },
      { id: "no",      label: "No — Reject"   },
      { id: "abstain", label: "Abstain"        },
    ],
    ballotStyle: "open",
    eligibleMemberIds: ["bm1", "bm2", "bm3", "bm4"],
    status: "Open",
    closingDate: "Jul 12, 2025",
    closingTime: "11:59 PM PT",
    createdAt: "Jul 5, 2025",
    votes: [
      { memberId: "bm1", optionId: "yes",     votedAt: "Jul 5, 2025" },
      { memberId: "bm2", optionId: "yes",     votedAt: "Jul 6, 2025" },
      { memberId: "bm3", optionId: null },
      { memberId: "bm4", optionId: null },
    ],
  },
  {
    id: "v2",
    title: "Change board meeting cadence to bi-monthly",
    description:
      "Proposal to shift from quarterly to bi-monthly board meetings starting Q4 2025. Meetings would be held every two months: Feb, Apr, Jun, Aug, Oct, Dec.",
    type: "yes-no-abstain",
    options: [
      { id: "yes",     label: "Yes — Approve" },
      { id: "no",      label: "No — Keep quarterly" },
      { id: "abstain", label: "Abstain"        },
    ],
    ballotStyle: "anonymous",
    eligibleMemberIds: ["bm1", "bm2", "bm3", "bm4"],
    status: "Closed",
    closingDate: "Jun 30, 2025",
    closingTime: "11:59 PM PT",
    createdAt: "Jun 22, 2025",
    votes: [
      { memberId: "bm1", optionId: "no",      votedAt: "Jun 23, 2025" },
      { memberId: "bm2", optionId: "no",      votedAt: "Jun 24, 2025" },
      { memberId: "bm3", optionId: "yes",     votedAt: "Jun 25, 2025" },
      { memberId: "bm4", optionId: "abstain", votedAt: "Jun 26, 2025" },
    ],
  },
  {
    id: "v3",
    title: "Select Q3 board meeting date",
    description:
      "Three proposed dates for the Q3 board meeting. Please select your preferred date. The date with the most votes will be confirmed.",
    type: "multi-option",
    options: [
      { id: "opt1", label: "Jul 15 — Tuesday 10am PT" },
      { id: "opt2", label: "Jul 18 — Friday 10am PT"  },
      { id: "opt3", label: "Jul 22 — Tuesday 2pm PT"  },
    ],
    ballotStyle: "open",
    eligibleMemberIds: ["bm1", "bm2", "bm3", "bm4", "bm5"],
    status: "Closed",
    closingDate: "Jun 28, 2025",
    closingTime: "5:00 PM PT",
    createdAt: "Jun 20, 2025",
    votes: [
      { memberId: "bm1", optionId: "opt2", votedAt: "Jun 21, 2025" },
      { memberId: "bm2", optionId: "opt2", votedAt: "Jun 22, 2025" },
      { memberId: "bm3", optionId: "opt1", votedAt: "Jun 22, 2025" },
      { memberId: "bm4", optionId: "opt2", votedAt: "Jun 23, 2025" },
      { memberId: "bm5", optionId: "opt3", votedAt: "Jun 24, 2025" },
    ],
  },
];

export const SEARCH_RESULTS = [
  {
    id: "sr1",
    type: "Resolution",
    title: "Authorization of Strategic Pivot to Enterprise GTM",
    snippet: "...Board approved the Company's revised go-to-market strategy — transitioning primary focus to enterprise customers following the <mark>pivot</mark> discussion...",
    meeting: "Q2 Board Meeting",
    date: "Jun 18, 2025",
    meetingId: "m1",
  },
  {
    id: "sr2",
    type: "Agenda Item",
    title: "Strategic Pivot Discussion",
    snippet: "...Evaluated SMB vs. enterprise focus. Board approved enterprise GTM after the <mark>pivot</mark> discussion, citing 3x pipeline improvement in early signals...",
    meeting: "Q2 Board Meeting",
    date: "Jun 18, 2025",
    meetingId: "m1",
  },
  {
    id: "sr3",
    type: "Minutes",
    title: "Q2 Board Meeting — Minutes",
    snippet: "...After extended discussion, the board unanimously endorsed the enterprise GTM <mark>pivot</mark>. Sarah Chen to present updated enterprise pipeline at Q3 meeting...",
    meeting: "Q2 Board Meeting",
    date: "Jun 18, 2025",
    meetingId: "m1",
  },
];
