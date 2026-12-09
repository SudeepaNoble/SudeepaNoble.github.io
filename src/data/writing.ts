// Edit this file to add new writing — articles, essays, threads, etc.
// `externalUrl` should be a real link; use a "#" placeholder if unpublished yet.

export type WritingCategory =
  | "Application Guide"
  | "Featured"
  | "Grad School"
  | "Life"
  | "Networking"
  | "Reflection"
  | "Thread";

export type WritingSection =
  | "Grad School Applications"
  | "Life, Work & Ideas"
  | "Products"
  | "Newsletter coming soon"
  | "Featured Mentions";

export type WritingEntry = {
  slug: string;
  title: string;
  shortDescription: string;
  section: WritingSection;
  category: WritingCategory;
  date: string; // ISO date, e.g. "2026-03-14"
  externalUrl: string;
  readingTime?: string; // e.g. "6 min read"
  xImpressions?: number[];
  mediumImpressions?: string;
  impressionsSummary?: string;
  internalArticle?: boolean;
};

export const writing: WritingEntry[] = [
  {
    slug: "study-abroad-loans-101",
    title: "Study Abroad Loans 101",
    shortDescription:
      "A practical primer on choosing student loans and avoiding unnecessary debt while studying abroad.",
    section: "Grad School Applications",
    category: "Application Guide",
    date: "2024-01-01",
    externalUrl:
      "https://medium.com/@sudeepa-kolli/study-abroad-loans-101-f4d03ed50614?sharedUserId=sudeepa-kolli",
    readingTime: "3 min read",
    mediumImpressions: "504",
    xImpressions: [2190, 44571],
    impressionsSummary: "47,265 impressions over Medium + X",
  },
  {
    slug: "choosing-the-right-masters-program",
    title: "Choosing the Right Program and University for Your Master's Degree",
    shortDescription:
      "How to think through fit, priorities, and tradeoffs before building a graduate school shortlist.",
    section: "Grad School Applications",
    category: "Application Guide",
    date: "2023-09-22",
    externalUrl:
      "https://medium.com/@sudeepa-kolli/a-guide-to-choosing-the-right-program-and-university-for-your-masters-degree-c00143dc1ced?sharedUserId=sudeepa-kolli",
    readingTime: "5 min read",
    xImpressions: [4726, 17729],
    impressionsSummary: "22,455 impressions over Medium + X",
  },
  {
    slug: "statement-of-purpose-for-grad-school",
    title: "Statement of Purpose for Grad School",
    shortDescription:
      "A guide to writing a focused, personal, and credible SOP for graduate school applications.",
    section: "Grad School Applications",
    category: "Application Guide",
    date: "2023-10-01",
    externalUrl:
      "https://medium.com/@sudeepa-kolli/statement-of-purpose-for-grad-school-438e5e147e0b?sharedUserId=sudeepa-kolli",
    readingTime: "4 min read",
    mediumImpressions: "2.8K",
    xImpressions: [2387],
    impressionsSummary: "5,187 impressions over Medium + X",
  },
  {
    slug: "crafting-the-ideal-grad-school-resume",
    title: "Crafting the Ideal Grad School Resume",
    shortDescription:
      "What to include, emphasize, and tighten when preparing a resume for graduate admissions.",
    section: "Grad School Applications",
    category: "Application Guide",
    date: "2023-10-01",
    externalUrl:
      "https://medium.com/@sudeepa-kolli/crafting-the-ideal-grad-school-resume-e603bcdccf81?sharedUserId=sudeepa-kolli",
    readingTime: "4 min read",
    mediumImpressions: "701",
    xImpressions: [1210, 10149],
    impressionsSummary: "12,060 impressions over Medium + X",
  },
  {
    slug: "navigating-the-journey-to-grad-school",
    title: "Navigating the Journey to Grad School",
    shortDescription:
      "A comprehensive starting point for planning, preparing, and moving through the grad school application process.",
    section: "Grad School Applications",
    category: "Grad School",
    date: "2023-10-28",
    externalUrl:
      "https://medium.com/@sudeepa-kolli/navigating-the-journey-to-grad-school-a-comprehensive-guide-4209b9e68a23?sharedUserId=sudeepa-kolli",
    readingTime: "8 min read",
    mediumImpressions: "2.4K",
    xImpressions: [10034],
    impressionsSummary: "12,434 impressions over Medium + X",
  },
  {
    slug: "google-wtm-apac-scholarship-2020",
    title: "Google WTM APAC Scholarship 2020",
    shortDescription:
      "A reflection on being selected for the Google Women Techmakers APAC scholarship and what the opportunity meant to me.",
    section: "Grad School Applications",
    category: "Grad School",
    date: "2020-07-07",
    externalUrl:
      "https://sudeepa-kolli.medium.com/google-wtm-apac-scholarship-2020-9dabe5ddf052",
    readingTime: "3 min read",
  },
  {
    slug: "myths-about-studying-abroad",
    title: "Myths About Studying Abroad",
    shortDescription:
      "A practical look at common assumptions about pursuing a master's degree abroad.",
    section: "Grad School Applications",
    category: "Application Guide",
    date: "2023-10-15",
    externalUrl:
      "https://sudeepa-kolli.medium.com/myths-about-studying-abroad-c060cef6335e",
    readingTime: "4 min read",
  },
  {
    slug: "unlocking-application-fee-waivers",
    title: "Unlocking Application Fee Waivers for Your Dream Universities",
    shortDescription:
      "A guide to finding and requesting application fee waivers when applying to universities.",
    section: "Grad School Applications",
    category: "Application Guide",
    date: "2023-10-05",
    externalUrl:
      "https://sudeepa-kolli.medium.com/unlocking-application-fee-waivers-for-your-dream-universities-3794ed546256",
    readingTime: "4 min read",
  },
  {
    slug: "networking-101",
    title: "Networking 101",
    shortDescription:
      "A guide to building thoughtful professional connections before you need them.",
    section: "Life, Work & Ideas",
    category: "Networking",
    date: "2024-07-24",
    externalUrl: "https://sudeepa-kolli.medium.com/networking-101-3c243943aa41",
    readingTime: "5 min read",
  },
  {
    slug: "techniques-i-learned-after-building-applications-through-codex",
    title: "10 Techniques I Learned After Building Applications Through Codex",
    shortDescription:
      "Practical lessons from building applications with Codex and learning where the tools help most.",
    section: "Products",
    category: "Thread",
    date: "2026-11-01",
    externalUrl:
      "https://sudeepa-kolli.medium.com/10-techniques-i-learned-after-building-applications-through-codex-b0427faa193f",
    readingTime: "6 min read",
  },
  {
    slug: "the-four-personality-paths",
    title: "The Four Personality Paths: How People Want to Be Approached",
    shortDescription:
      "A framework for understanding how different people prefer to communicate and be approached.",
    section: "Life, Work & Ideas",
    category: "Reflection",
    date: "2026-01-18",
    externalUrl:
      "https://sudeepa-kolli.medium.com/the-four-personality-paths-how-people-want-to-be-approached-9133b7c43e2a",
    readingTime: "5 min read",
  },
  {
    slug: "i-am-writing-this-only-to-feel-lighter",
    title: "I Am Writing This Only to Feel Lighter",
    shortDescription:
      "A personal reflection on writing through a difficult moment without trying to make it dramatic.",
    section: "Life, Work & Ideas",
    category: "Life",
    date: "2026-02-22",
    externalUrl:
      "https://sudeepa-kolli.medium.com/i-am-writing-this-only-to-feel-lighter-4ab97c0b1c3b",
    readingTime: "4 min read",
  },
  {
    slug: "x-thread-2014568664910201092",
    title: "The Art of Reaching Out",
    shortDescription:
      "An X article about reaching out with intention, building meaningful connections, and creating opportunities through conversation.",
    section: "Life, Work & Ideas",
    category: "Networking",
    date: "2026-01-23",
    externalUrl: "https://x.com/i_sudeepa/status/2014568664910201092?s=20",
    readingTime: "2 min read",
    internalArticle: true,
    xImpressions: [104080],
    impressionsSummary: "104,080 impressions over X",
  },
  {
    slug: "thinking-about-moving-back-to-india",
    title: "Thinking About Moving Back to India? Here’s What I’d Consider Before Doing It.",
    shortDescription:
      "An X article on comparing the lives you could build in India and the U.S., from work and daily routines to relationships and personal freedom.",
    section: "Life, Work & Ideas",
    category: "Life",
    date: "2026-09-23",
    externalUrl: "https://x.com/i_sudeepa/status/2102774861135483047?s=20",
    xImpressions: [72441],
    impressionsSummary: "72,441 impressions over X",
    internalArticle: true,
  },
  {
    slug: "x-thread-2015265792422736209",
    title: "Discipline for People Who Hate Routines",
    shortDescription:
      "An X article on navigating life choices, personal growth, and the things worth paying attention to.",
    section: "Life, Work & Ideas",
    category: "Reflection",
    date: "2026-01-25",
    externalUrl: "https://x.com/i_sudeepa/status/2015265792422736209?s=20",
    readingTime: "2 min read",
    xImpressions: [11518],
    impressionsSummary: "11,518 impressions over X",
    internalArticle: true,
  },
  {
    slug: "clear-switches-prevent-burnout",
    title: "How to Build a Side Project With a Full-Time Job and Not Burn Out",
    shortDescription:
      "An X article on why your brain needs boundaries between work, projects, and rest before everything starts to blur.",
    section: "Life, Work & Ideas",
    category: "Life",
    date: "2026-01-26",
    externalUrl: "https://x.com/i_sudeepa/status/2015668517522300974?s=20",
    readingTime: "3 min read",
    xImpressions: [35401],
    impressionsSummary: "35,401 impressions over X",
    internalArticle: true,
  },
  {
    slug: "creativity-is-not-a-luxury",
    title: "Do You Have the Courage to Bring Forth the Treasures That Are Hidden Within You?",
    shortDescription:
      "An X article on art, beauty, and why making things matters even when it serves no practical purpose.",
    section: "Life, Work & Ideas",
    category: "Reflection",
    date: "2026-03-08",
    externalUrl: "https://x.com/i_sudeepa/status/2030480867139998085?s=20",
    readingTime: "3 min read",
    xImpressions: [2312],
    impressionsSummary: "2,312 impressions over X",
    internalArticle: true,
  },
  {
    slug: "how-to-find-your-next-product-idea",
    title: "How to Find Your Next Product Idea",
    shortDescription:
      "A practical guide to spotting unsolved problems, observing changing expectations, and validating what to build next.",
    section: "Products",
    category: "Thread",
    date: "2026-12-09",
    externalUrl: "https://x.com/i_sudeepa/status/2130529805145936309?a=T2sz8YXc1IBsmoPlfTE&s=20",
    xImpressions: [],
    internalArticle: true,
  },
  {
    slug: "i-thought-i-had-more-time-in-boise",
    title: "I Thought I Had More Time in Boise",
    shortDescription:
      "a reflection on postponed plans, ordinary evenings, and making room for the people and experiences that matter.",
    section: "Newsletter coming soon",
    category: "Reflection",
    date: "2026-11-30",
    externalUrl: "#",
    readingTime: "4 min read",
    internalArticle: true,
  },
  {
    slug: "cna-india-brain-drain",
    title: "India’s Brain Drain Easing? Why More Tech Workers Are Coming Home",
    shortDescription:
      "Featured by Channel News Asia in a story about Indian tech workers returning home, immigration uncertainty, and the opportunities and challenges they encounter.",
    section: "Featured Mentions",
    category: "Featured",
    date: "2026-09-18",
    externalUrl:
      "https://www.channelnewsasia.com/asia/india-brain-drain-tech-workers-coming-home-6391866",
    readingTime: "6 min read",
  },
  {
    slug: "the-ken-study-abroad-gurus",
    title: "Move Over Finfluencers, the Study Abroad Gurus Are Here",
    shortDescription:
      "Featured in The Ken's Ed Set Go coverage on creators helping students navigate studying abroad.",
    section: "Featured Mentions",
    category: "Featured",
    date: "2024-01-01",
    externalUrl:
      "https://the-ken.com/edsetgo/move-over-finfluencers-the-study-aboard-gurus-are-here/",
    readingTime: "3 min read",
  },
  {
    slug: "the-hindu-google-wtm-scholarship",
    title: "Vignan Student Secures Google's WTM Scholarship",
    shortDescription:
      "Featured in The Hindu for receiving Google's Women Techmakers scholarship.",
    section: "Featured Mentions",
    category: "Featured",
    date: "2020-07-28",
    externalUrl:
      "https://www.thehindu.com/news/national/andhra-pradesh/vignan-student-secures-googles-wtm-scholarship/article32215785.ece/amp/",
    readingTime: "3 min read",
  },
  {
    slug: "ndtv-american-dream-quote",
    title: "Was It the Right Choice? The American Dream, Now a Nightmare for Many",
    shortDescription:
      "Quoted by NDTV Opinion on the risks and tradeoffs of moving to the US for a master's degree.",
    section: "Featured Mentions",
    category: "Featured",
    date: "2024-05-01",
    externalUrl:
      "https://www.ndtv.com/opinion/was-it-the-right-choice-the-american-dream-now-a-nightmare-for-many-5616883/amp/1",
    readingTime: "5 min read",
  },
];
