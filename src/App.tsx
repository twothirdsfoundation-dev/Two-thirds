// Trigger Vercel rebuild for reverted layout
import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion";
import {
  ShieldCheck,
  Menu,
  X,
  Landmark,
  ChevronRight,
  BookOpen,
  Anchor,
  Fish,
  Leaf,
  LifeBuoy,
  GraduationCap,
  Waves,
  Activity,
  Compass,
  Calendar,
  User,
  Clock,
  ArrowLeft,
  HeartHandshake,
  Library,
  MessageSquare,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Heart,
  Target,
  ExternalLink
} from "lucide-react";

// Import local images from assets
import coastalEducation from "./assets/coastal-education.png";
import empowermentWomen from "./assets/empowerment-women.png";
import mangroveRestoration from "./assets/mangrove-restoration.png";
import coastalLivelihoods from "./assets/coastal-livelihoods.png";
import logo from "./assets/logo.png";
import logoWhite from "./assets/logo-white.png";
import healthNutrition from "./assets/health-nutrition.png";
import heroBackground from "./assets/hero-sunset-waves.png";
import waveSplash from "./assets/Hero Below.png";
import elementsCrow from "./assets/Elements-Crow.png";
import educareClassroom from "./assets/educare-classroom.png";
import coastalApproachBg from "./assets/coastal-approach-bg.png";
import perumathuraVillage from "./assets/perumathura-village.png";
import underwaterBackdrop from "./assets/underwater-backdrop.jpg";
import coastalCommunityHero from "./assets/coastal-community-hero.jpg";

// Import Environment Initiative images
import envImage1 from "./assets/Enviroment/image 1.webp";
import envImage2 from "./assets/Enviroment/image. 2.webp";
import envImage3 from "./assets/Enviroment/image 3.webp";
import envImage4 from "./assets/Enviroment/image 4.webp";
import envImage5 from "./assets/Enviroment/image 5.webp";
import envImage6 from "./assets/Enviroment/image 6.webp";

// Data Models
interface FocusArea {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
  description: string;
  accomplishments: string;
  image: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  author: string;
  readTime: string;
  image: string;
  category: string;
  quote?: string;
  authorRole?: string;
  avatarInitials?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "perumathura-days",
    title: "Perumathura Days: A Gram Fellow's Exploration of a Coastal Village in Kerala",
    excerpt: "IIT Gandhinagar Gram Fellow Lukman explores the peninsula of Perumathura, delving into coastal resilience, community networks, and the fisherfolk's place in the Kerala model of development.",
    date: "January 21, 2026",
    author: "Lukman",
    readTime: "7 min read",
    image: perumathuraVillage,
    category: "Field Diaries",
    content: [
      "The last three weeks of 2023 marked a profoundly memorable period in my life, providing a remarkable conclusion to the year. As a Gram Fellow from IIT Gandhinagar, I had the privilege of residing in the enchanting coastal village of Perumathura, nestled in the Thiruvananthapuram district of Kerala, located 340 km away from my hometown during the winter break. While initially disheartened about missing out on spending the vacation with my family while my friends did, my time in Perumathura was so fulfilling that it mitigated the longing for my home and village. As an M.A. Society and Culture research student, I am particularly grateful for the invaluable ethnographic experience gained during this stint, made possible through the generosity of the remarkable individuals in this coastal haven. This blog recounts my journey, capturing the essence of my experiences during these weeks in Perumathura.",
      "Gram Fellowship of IIT Gandhinagar aims to encourage students to immerse themselves in the experience of village life. During the fellowship stay, students are expected to engage with the village community to understand their concerns, welfare, values, and beyond. The students also have the opportunity to comprehend prevailing socio-political, economic, cultural, and humanitarian factors in the community. They are encouraged to earn their livelihood and meet their needs by working for the community during their stay in the village. Gram fellows are required to spend three weeks during the winter break experiencing the life of common rural people who may not have access to sufficient resources. It is considered an opportunity for fellows to think beyond technological interventions and address the concerns of the community. Beyond that, fellows are free to conduct fieldwork with specific objectives aligned with their academic research interests.",
      "In the heart of Kerala's marine richness lies a disregarded community, the skilled fisherfolk integral to the state's identity yet often ignored in the acclaimed \"Kerala model of development\". Despite being the lifeline of Malayali diets, the fisherfolk face social prejudices based on caste and class. Nevertheless, the resilience and selflessness exhibited by fishermen in times of crisis are truly remarkable. I vividly recall their heroic efforts during the devastating 2018 flood when they brought their boats to rescue those stranded in the affected hinterland areas, including my own locality. These aspects have instilled in me a desire to delve further into the intricacies of the lives of a coastal community, thereby proposing it for the Gram Fellowship.",
      "Additionally, I am interested in studying more about the Muslim fisherfolk community, which led me in search of a suitable field. As I hail from Malabar, I first thought of selecting a coastal village in North Kerala. However, the Fellowship committee suggested exploring beyond my familiar space, leading me to the southernmost district, Thiruvananthapuram, the heart of Kerala's coastal region with the largest fishing population. Following thorough digital surveying and inquiries, I chose Perumathura, a lush hamlet nestled between Kadinamkulam backwaters and the Arabian Sea, flourishing with fishing, coir production, and a significant Muslim heritage tied to the legendary Chera King Cheraman Perumal.",
      "Perumathura is situated as a serene coastal hamlet, resembling a peninsula, nestled between the Kadinamkulam backwaters in the east, the Arabian Sea in the west, Muthalappozhi estuary in the north, and Mariyanadu in the south. Despite not being officially recognized as a single administrative unit, the people of Perumathura identify themselves within these distinct boundaries, often referring to it as \"Akhila Perumathura\" (All Perumathura). The village is scattered across three local gram panchayats: Chirayinkeezh, Azhoor, and Kadinamkulam, dividing between Chirayinkeezh and Thiruvananthapuram taluks. With their headquarters located quite a distance away from the village, the need for proper decentralization has arisen, prompting discussions about establishing a separate panchayat for Perumathura to address common challenges. Due to the absence of a vehicle, most of my exploration was conducted on foot. Nevertheless, I thoroughly enjoyed strolling through the length and breadth of Perumathura, which consistently offered picturesque visuals, providing ample material for my phone camera."
    ]
  },
  {
    id: "2",
    slug: "fathimas-story",
    title: "A New Light in the Classroom: How Educare Changed My Daughter's Future",
    excerpt: "Fathima Beevi, a coir worker from Perumathura, speaks about the evening tuition center that helped her daughter excel in reading and arithmetic, changing her school path.",
    date: "March 15, 2026",
    author: "Fathima Beevi",
    readTime: "4 min read",
    image: educareClassroom,
    category: "Impact Stories",
    quote: "Before the evening study center started, my daughter struggled with reading. Now she is the first in her class, and she wants to become a teacher herself.",
    authorRole: "Mother & Coir Worker",
    avatarInitials: "FB",
    content: [
      "Living in a coastal hamlet like Perumathura, work options for women are mostly limited to coir spinning or household work. Daily wages are small, and after a long day at the coir unit, it was hard for me to sit down and teach my children. We did not have proper desks, books, or tutors who could help my daughter, Amina, with her school homework. She was falling behind in school, struggling to read simple words in Malayalam and English.",
      "When the Two-Thirds Community Foundation opened the local evening Educare study center in our village, Amina started going there every evening. The center provided shepherded support, textbooks, study materials, and enthusiastic mentors who taught in a friendly way. The change was visible in a matter of months.",
      "Amina started enjoying her classes. Her math and reading skills improved dramatically. Last week, she brought home her school report card and she had scored the highest marks in her division. Seeing her study with confidence has changed how we look at her future. She now talks about wanting to become a school teacher one day, and I know that with the support of the Educare center, she can actually do it."
    ]
  },
  {
    id: "3",
    slug: "kunjumons-story",
    title: "Navigating Safely: How the Safety Net Project Saved My Husband at Sea",
    excerpt: "Traditional fisherman Kunjumon shares how the safety training and first-aid kits provided by the Safety Net Project helped his crew manage a mid-sea engine crisis.",
    date: "April 2, 2026",
    author: "Kunjumon",
    readTime: "5 min read",
    image: coastalLivelihoods,
    category: "Impact Stories",
    quote: "When our boat engine failed 5 miles out, the first-aid training and communication protocols we learned saved our lives. We knew exactly who to call.",
    authorRole: "Traditional Fisherman",
    avatarInitials: "KM",
    content: [
      "For traditional fishermen in Perumathura, going out to sea is a gamble we play every day. While modern trawlers have advanced navigation and backup systems, our small fiberglass boats rely entirely on outboard engines and local weather knowledge. When something goes wrong mid-sea, help is miles away and communication is extremely difficult.",
      "A few months ago, the Two-Thirds Safety Net Project held a marine safety workshop in our ward. They distributed emergency first-aid kits and trained us in emergency protocols: how to administer CPR, handle minor injuries, signal for help, and coordinate rescue using simple mobile communication links.",
      "Last week, our engine failed five miles off the coast during rough weather. Water was entering the boat, and panic started. Instead of losing our heads, we followed the exact protocol we learned. We secured the boat, used the emergency numbers provided to alert the coastal rescue team, and administered basic first aid to a crew member who cut his arm on the motor mount. Within an hour, a rescue boat reached us. The training saved our lives, and the Safety Net Project is truly a shield for the fishing families here."
    ]
  },
  {
    id: "4",
    slug: "shajithas-story",
    title: "From Housewife to Cooperative Leader: The Penma Empowerment Journey",
    excerpt: "Shajitha explains the journey of Penma Self-Help Group, which enabled coastal women to build their own local dry-fish value-addition brand.",
    date: "May 10, 2026",
    author: "Shajitha",
    readTime: "6 min read",
    image: empowermentWomen,
    category: "Impact Stories",
    quote: "We never had our own savings. Today, through our value-addition center, 25 of us are financially independent and managing our own dry-fish brand.",
    authorRole: "President, Penma SHG",
    avatarInitials: "SJ",
    content: [
      "For generations, the women of Perumathura have been dependent on whatever income their husbands brought from the sea. When the catch was poor, families struggled to buy daily groceries. Coir weaving, our traditional livelihood, was declining, leaving almost no jobs for women in the village.",
      "Through the Two-Thirds Women Empowerment initiative, we formed the Penma Self-Help Group. We began with basic savings circles and then started our own value-addition center for dry-fish production. Instead of selling the fish fresh at low market prices, we processed, dried, packaged, and branded the product ourselves.",
      "The foundation provided us with modern solar dryers and packing machines, which keep the fish hygienic and improve shelf life. Today, our cooperative consists of 25 local women. We manage our own bank accounts, track sales, and split the profits. For the first time in our lives, we have financial independence and our children can go to better colleges. We are no longer bystanders; we are builders."
    ]
  }
];

// Allow WordPress to inject active posts dynamically via window.wpPosts (Field Notes)
export const activeFieldNotes: BlogPost[] = (typeof window !== "undefined" && (window as any).wpPosts) 
  ? (window as any).wpPosts 
  : blogPosts.filter(p => p.category === "Field Diaries" || p.category === "field-notes");

// Allow WordPress to inject active impact stories dynamically via window.wpImpactStories
export const activeImpactStories: BlogPost[] = (typeof window !== "undefined" && (window as any).wpImpactStories) 
  ? (window as any).wpImpactStories 
  : blogPosts.filter(p => p.category === "Impact Stories" || p.category === "impact-stories");

// Retain activePosts for compatibility with page routing lookups
export const activePosts: BlogPost[] = [...activeFieldNotes, ...activeImpactStories];


export interface TeamSectionMeta {
  id?: string;
  name: string;
  order?: number;
  description?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  image?: string;
  order?: number;
  section?: string;
  sectionOrder?: number;
  sectionDescription?: string;
  sections?: TeamSectionMeta[];
}

// Data Definition
const teamMembers: TeamMember[] = [
  {
    name: "Ahmed Sajid",
    role: "Founder & Director",
    bio: "Professional Social Worker with years of field experience in coastal community organizing.",
    initials: "AS",
    order: 1
  },
  {
    name: "Lijin Lowrence",
    role: "Director",
    bio: "Global technology professional based in the USA, managing international partnerships.",
    initials: "LL",
    order: 2
  },
  {
    name: "Jaseemul Farhan",
    role: "Co-founder",
    bio: "PhD Scholar at Jamia Millia Islamia, leading research and advocacy projects.",
    initials: "JF",
    order: 3
  },
  {
    name: "Khaleel Hamadan",
    role: "Member",
    bio: "Architect based in Turkey, advising on eco-friendly community infrastructure projects.",
    initials: "KH",
    order: 4
  },
  {
    name: "Adil Bin A. V.",
    role: "Digital Systems Architect",
    bio: "Systems architect, designing digital platforms and technical flows for community programmes.",
    initials: "AB",
    order: 5
  }
];

function getClientTeamMembersSnapshot(): TeamMember[] {
  if (typeof window === "undefined") return teamMembers;
  const wpTeam = (window as TwoThirdsWindow).wpTeamMembers;
  return Array.isArray(wpTeam) ? wpTeam : teamMembers;
}

export const activeTeamMembers: TeamMember[] = (typeof window !== "undefined" && Array.isArray((window as TwoThirdsWindow).wpTeamMembers))
  ? (window as TwoThirdsWindow).wpTeamMembers!
  : teamMembers;

export interface FoundationEvent {
  id: string | number;
  title: string;
  description: string;
  date: string;
  time?: string;
  location: string;
  link?: string;
  image?: string;
}

export const defaultEvents: FoundationEvent[] = [
  {
    id: "e1",
    title: "Coastal Mangrove Planting & Conservation",
    date: "July 24, 2026",
    time: "07:30 AM - 11:30 AM",
    location: "Perumathura Estuary, Trivandrum",
    description: "Join hands with local traditional fisherfolk to plant mangrove saplings along the estuary, helping rebuild coastal defense lines and support local marine nurseries.",
    link: "#"
  },
  {
    id: "e2",
    title: "Penma Solar Dry-Fish Value Addition Workshop",
    date: "August 12, 2026",
    time: "10:00 AM - 02:00 PM",
    location: "Women Cooperative Center, Ward 5",
    description: "A shepherded training and demonstration workshop led by the Penma SHG on solar drying tech, packaging standards, and direct cooperative market links.",
    link: "#"
  },
  {
    id: "e3",
    title: "Educare Center Evening Tutor Interactive Session",
    date: "September 05, 2026",
    time: "04:30 PM - 06:30 PM",
    location: "Supplementary Study Center, Perumathura",
    description: "Interactive session bringing together teachers, parent representatives, and volunteers to align curricula with school boards and celebrate reading accomplishments.",
    link: "#"
  }
];

export const activeEvents: FoundationEvent[] = (typeof window !== "undefined" && (window as any).wpEvents)
  ? (window as any).wpEvents
  : defaultEvents;

export interface Campaign {
  id: string | number;
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  category: string;
  timeline: string;
  status: "active" | "urgent" | "upcoming" | "completed" | string;
  isFeatured?: boolean;
  is80G?: boolean;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  razorpayButtonId?: string;
  razorpayUrl?: string;
  image?: string;
  impactItems?: string[];
}

export interface RazorpayConfig {
  enabled: boolean;
  mode: "test" | "live" | string;
  keyId: string;
  defaultButtonId: string;
  badge: string;
  title: string;
  subtitle: string;
}

interface TwoThirdsWindow extends Window {
  wpCampaigns?: Campaign[];
  wpRazorpayConfig?: Partial<RazorpayConfig>;
  wpTeamMembers?: TeamMember[];
}

const defaultRazorpayConfig: RazorpayConfig = {
  enabled: true,
  mode: "test",
  keyId: "",
  defaultButtonId: "",
  badge: "Active Campaigns",
  title: "Fuel Grassroots Coastal Change",
  subtitle:
    "Support verified coastal initiatives in Perumathura directly through Razorpay. Eligible donations qualify for Section 80G tax exemption."
};

const defaultCampaigns: Campaign[] = [
  {
    id: "c1",
    slug: "educare-study-kits",
    title: "Educare Digital Library & Evening Study Kits",
    excerpt:
      "Equipping evening coastal study centres in Perumathura with bilingual books, solar study lamps, and STEM learning kits for 350+ fisherfolk children.",
    description:
      "Coastal children often lack quiet study spaces, reference books, and reliable evening lighting during monsoon power cuts. This campaign funds bilingual libraries, school exam workbooks, and digital learning tablets across our Perumathura Educare centers.",
    category: "Education",
    timeline: "Active • 2026 Goal",
    status: "urgent",
    isFeatured: true,
    is80G: true,
    targetAmount: 500000,
    raisedAmount: 285000,
    donorCount: 64,
    razorpayButtonId: "",
    razorpayUrl: "",
    image: educareClassroom,
    impactItems: [
      "₹500 — Monthly workbook & stationery kit for 1 coastal student",
      "₹2,500 — Reference books & STEM learning tools for a study center",
      "₹10,000 — Digital learning tablet & solar backup study station"
    ]
  },
  {
    id: "c2",
    slug: "mangrove-estuary-drive",
    title: "Coastal Mangrove & Estuary Resilience Drive",
    excerpt:
      "Restoring protective mangrove buffers along the Perumathura estuary with local fisherfolk and youth eco-stewards to defend against tidal erosion.",
    description:
      "Rising sea surges threaten coastal homes and breeding grounds. Working alongside traditional fisherfolk and student volunteers, this campaign establishes native mangrove nurseries and supports shoreline clean-ups and youth climate workshops.",
    category: "Environment",
    timeline: "Monsoon & Tide Buffer 2026",
    status: "active",
    isFeatured: false,
    is80G: true,
    targetAmount: 350000,
    raisedAmount: 140000,
    donorCount: 31,
    razorpayButtonId: "",
    razorpayUrl: "",
    image: mangroveRestoration,
    impactItems: [
      "₹600 — Plant & nurture 10 native mangrove saplings",
      "₹3,000 — Estuary nursery upkeep & local steward stipend",
      "₹15,000 — Coastal Walk & Sea Voices climate workshop for 40 students"
    ]
  },
  {
    id: "c3",
    slug: "youth-solar-dryfish-units",
    title: "Youth & Women Solar Dry-Fish Enterprise Units",
    excerpt:
      "Backing youth enterprise skills and solar-hybrid fish-drying cooperatives led by local SHGs so coastal families retain fair value without middlemen.",
    description:
      "Traditional fishing families often lose value at distressed dockside auctions. By funding hygienic solar drying racks, cooperative packaging, and youth digital bookkeeping training, this campaign helps local women and youth build year-round income resilience.",
    category: "Youth & Livelihood",
    timeline: "Cooperative Scale-Up 2026",
    status: "active",
    isFeatured: false,
    is80G: true,
    targetAmount: 400000,
    raisedAmount: 195000,
    donorCount: 42,
    razorpayButtonId: "",
    razorpayUrl: "",
    image: coastalLivelihoods,
    impactItems: [
      "₹1,500 — Hygienic packaging & labeling supplies for a cooperative batch",
      "₹5,000 — Youth entrepreneurship & UPI bookkeeping workshop",
      "₹25,000 — Co-fund a solar-hybrid dry-fish rack for a women's SHG"
    ]
  }
];

function getCampaignFallbackImage(category: string): string {
  const cat = (category || "").toLowerCase();
  if (cat.includes("educat")) return educareClassroom;
  if (cat.includes("environ") || cat.includes("climate") || cat.includes("mangrove")) return mangroveRestoration;
  if (cat.includes("women")) return empowermentWomen;
  if (cat.includes("health")) return healthNutrition;
  if (cat.includes("livelihood") || cat.includes("youth")) return coastalLivelihoods;
  return coastalApproachBg;
}

/**
 * Option 2: Embedded Razorpay Payment Button (Dashboard-managed pl_... ID)
 * Uses an isolated form ref per instance so multiple campaign buttons mount safely in React & SSR.
 */
function RazorpayPaymentButton({
  buttonId,
  className = ""
}: {
  buttonId: string;
  className?: string;
}) {
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl || !buttonId) return;

    formEl.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/payment-button.js";
    script.async = true;
    script.dataset.payment_button_id = buttonId;
    formEl.appendChild(script);

    return () => {
      formEl.innerHTML = "";
    };
  }, [buttonId]);

  if (!buttonId) return null;

  return (
    <div className={`razorpay-button-container ${className}`}>
      <form ref={formRef} className="inline-flex items-center justify-center min-h-[42px]" />
    </div>
  );
}

function formatINR(amount: number): string {
  return "₹" + Math.max(0, Math.round(amount || 0)).toLocaleString("en-IN");
}

function getStatusBadgeStyle(status: string) {
  switch ((status || "active").toLowerCase()) {
    case "urgent":
      return { label: "Urgent Priority", classes: "bg-[#B24C35] text-white" };
    case "completed":
      return { label: "Goal Reached", classes: "bg-emerald-600 text-white" };
    case "upcoming":
      return { label: "Upcoming", classes: "bg-amber-500 text-stone-950" };
    default:
      return { label: "Active Campaign", classes: "bg-[#14B8A6] text-[#00263C]" };
  }
}

const subscribeNoop = () => () => {};

function getClientCampaignsSnapshot(): Campaign[] {
  if (typeof window === "undefined") return defaultCampaigns;
  const wpCamps = (window as TwoThirdsWindow).wpCampaigns;
  return Array.isArray(wpCamps) ? wpCamps : defaultCampaigns;
}

let cachedRazorpayConfig: RazorpayConfig | null = null;
function getClientRazorpayConfigSnapshot(): RazorpayConfig {
  if (cachedRazorpayConfig) return cachedRazorpayConfig;
  if (typeof window === "undefined") return defaultRazorpayConfig;
  const wpConfig = (window as TwoThirdsWindow).wpRazorpayConfig;
  cachedRazorpayConfig =
    wpConfig && typeof wpConfig === "object"
      ? { ...defaultRazorpayConfig, ...wpConfig }
      : defaultRazorpayConfig;
  return cachedRazorpayConfig;
}

function CampaignCard({
  campaign,
  defaultButtonId,
  onSelect
}: {
  campaign: Campaign;
  defaultButtonId: string;
  onSelect: (campaign: Campaign) => void;
}) {
  const target = Math.max(1, Number(campaign.targetAmount) || 0);
  const raised = Math.max(0, Number(campaign.raisedAmount) || 0);
  const pct = Math.min(100, Math.round((raised / target) * 100));
  const statusMeta = getStatusBadgeStyle(campaign.status);
  const effectiveButtonId = (campaign.razorpayButtonId || defaultButtonId || "").trim();
  const coverSrc = campaign.image || getCampaignFallbackImage(campaign.category);

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-stone-200/70 shadow-sm hover:shadow-xl hover:border-stone-300/80 transition-all duration-300 flex flex-col h-full group text-left">
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden bg-stone-100 shrink-0">
        <img
          src={coverSrc}
          alt={campaign.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent pointer-events-none" />
        <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-[#003B5C] font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">
          {campaign.category || "Community"}
        </span>
        <span className={`absolute top-4 right-4 font-mono text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs ${statusMeta.classes}`}>
          {statusMeta.label}
        </span>
        {campaign.is80G !== false && (
          <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 bg-[#003B5C]/90 backdrop-blur-sm text-[#2DD4BF] font-mono text-[10px] font-bold px-2.5 py-1 rounded-md">
            <ShieldCheck className="w-3 h-3" />
            80G Tax Exempt
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-grow space-y-4">
        <div className="space-y-2">
          {campaign.timeline && (
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-stone-400">
              {campaign.timeline}
            </span>
          )}
          <h3 className="font-display font-bold text-lg text-[#003B5C] leading-snug group-hover:text-[#B24C35] transition-colors line-clamp-2">
            {campaign.title}
          </h3>
          <p className="text-stone-600 text-xs leading-relaxed font-sans line-clamp-3">
            {campaign.excerpt}
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/60 space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="font-display font-extrabold text-base text-[#003B5C]">
                {formatINR(raised)}
              </span>
              <span className="text-[11px] text-stone-500 ml-1">raised</span>
            </div>
            <span className="font-mono text-[11px] font-bold text-[#155E75]">{pct}%</span>
          </div>

          <div className="w-full h-2.5 bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#003B5C] via-[#155E75] to-[#14B8A6] rounded-full transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-stone-500 font-mono">
            <span>Goal: {formatINR(target)}</span>
            <span>{campaign.donorCount || 0} supporters</span>
          </div>
        </div>

        {/* Top Impact Milestones */}
        {campaign.impactItems && campaign.impactItems.length > 0 && (
          <ul className="space-y-1.5 flex-grow">
            {campaign.impactItems.slice(0, 2).map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-[11px] text-stone-600 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Action Footer */}
        <div className="pt-4 mt-auto border-t border-stone-100 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {effectiveButtonId ? (
              <RazorpayPaymentButton
                key={`${campaign.id}-${effectiveButtonId}`}
                buttonId={effectiveButtonId}
              />
            ) : campaign.razorpayUrl ? (
              <a
                href={campaign.razorpayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#003B5C] hover:bg-[#004E7A] text-white font-display font-bold text-xs tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-sm uppercase"
              >
                <span>Donate via Razorpay</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(campaign)}
                className="inline-flex items-center gap-2 bg-[#B24C35] hover:bg-[#C85B43] text-white font-display font-bold text-xs tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-sm uppercase cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" />
                <span>Support Campaign</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onSelect(campaign)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#003B5C] hover:text-[#B24C35] transition-colors uppercase tracking-wider font-display cursor-pointer ml-auto"
            >
              <span>Details</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CampaignDetailsModal({
  campaign,
  defaultButtonId,
  onClose,
  setCurrentView
}: {
  campaign: Campaign | null;
  defaultButtonId: string;
  onClose: () => void;
  setCurrentView: (view: string) => void;
}) {
  return (
    <AnimatePresence>
      {campaign && (() => {
        const modalTarget = Math.max(1, Number(campaign.targetAmount) || 0);
        const modalRaised = Math.max(0, Number(campaign.raisedAmount) || 0);
        const modalPct = Math.min(100, Math.round((modalRaised / modalTarget) * 100));
        const modalButtonId = (campaign.razorpayButtonId || defaultButtonId || "").trim();
        const modalCover = campaign.image || getCampaignFallbackImage(campaign.category);

        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 text-left my-auto"
            >
              <div className="relative h-52 sm:h-60 bg-stone-900">
                <img
                  src={modalCover}
                  alt={campaign.title}
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent" />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Campaign Details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#003B5C] flex items-center justify-center shadow-md cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 space-y-1.5 text-white">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-white/15 backdrop-blur-md text-white font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded">
                      {campaign.category}
                    </span>
                    {campaign.is80G !== false && (
                      <span className="inline-flex items-center gap-1 bg-[#14B8A6]/90 text-[#00263C] font-mono text-[10px] font-bold uppercase px-2.5 py-0.5 rounded">
                        <ShieldCheck className="w-3 h-3" />
                        80G Eligible
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight">
                    {campaign.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto">
                {/* Progress Bar */}
                <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/70 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-display font-extrabold text-xl text-[#003B5C]">
                        {formatINR(modalRaised)}
                      </span>
                      <span className="text-xs text-stone-500 ml-1.5">
                        raised of {formatINR(modalTarget)} goal
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#155E75]">
                      {modalPct}% funded • {campaign.donorCount || 0} supporters
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-stone-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#003B5C] to-[#14B8A6] rounded-full"
                      style={{ width: `${modalPct}%` }}
                    />
                  </div>
                </div>

                {/* Narrative */}
                <p className="text-stone-700 text-sm leading-relaxed font-sans">
                  {campaign.description || campaign.excerpt}
                </p>

                {/* Impact Breakdown */}
                {campaign.impactItems && campaign.impactItems.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-display font-bold text-sm text-[#003B5C] uppercase tracking-wider">
                      What Your Contribution Funds
                    </h4>
                    <div className="grid gap-2">
                      {campaign.impactItems.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 bg-[#FAF9F6] border border-stone-200/70 rounded-xl p-3 text-xs text-stone-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Donation Action */}
                <div className="bg-[#003B5C]/5 border border-[#003B5C]/15 rounded-2xl p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <span className="font-display font-bold text-sm text-[#003B5C] block">
                        Contribute Securely via Razorpay
                      </span>
                      <span className="text-[11px] text-stone-500 block">
                        Section 8 Foundation (CIN: U88900KL2026NPL100608) • 80G tax receipt eligible
                      </span>
                    </div>

                    {modalButtonId ? (
                      <RazorpayPaymentButton
                        key={`modal-${campaign.id}-${modalButtonId}`}
                        buttonId={modalButtonId}
                      />
                    ) : campaign.razorpayUrl ? (
                      <a
                        href={campaign.razorpayUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#003B5C] hover:bg-[#004E7A] text-white font-display font-bold text-xs tracking-wider px-5 py-3 rounded-xl transition-all shadow-sm uppercase"
                      >
                        <span>Donate via Razorpay</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:twothirdsfoundation@gmail.com?subject=${encodeURIComponent(
                            "Donation Inquiry: " + campaign.title
                          )}`}
                          className="inline-flex items-center gap-2 bg-[#B24C35] hover:bg-[#C85B43] text-white font-display font-bold text-xs tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-sm uppercase"
                        >
                          <span>Contribute / Pledge</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            setCurrentView("get-involved");
                          }}
                          className="inline-flex items-center gap-1.5 bg-white border border-stone-300 text-[#003B5C] font-display font-bold text-xs tracking-wider px-4 py-2.5 rounded-xl hover:bg-stone-50 uppercase cursor-pointer"
                        >
                          <span>Get Involved</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })()}
    </AnimatePresence>
  );
}

/**
 * Compact Home Page invitation bridging cleanly to the dedicated Campaigns page
 */
function HomeCampaignsTeaser({ setCurrentView }: { setCurrentView: (view: string) => void }) {
  const campaigns = useSyncExternalStore(
    subscribeNoop,
    getClientCampaignsSnapshot,
    () => defaultCampaigns
  );
  const razorpayConfig = useSyncExternalStore(
    subscribeNoop,
    getClientRazorpayConfigSnapshot,
    () => defaultRazorpayConfig
  );

  if (!razorpayConfig.enabled) {
    return null;
  }

  const totalRaised = campaigns.reduce((sum, c) => sum + (Number(c.raisedAmount) || 0), 0);
  const totalTarget = campaigns.reduce((sum, c) => sum + Math.max(1, Number(c.targetAmount) || 0), 0);
  const totalSupporters = campaigns.reduce((sum, c) => sum + (Number(c.donorCount) || 0), 0);
  const overallPct = totalTarget > 0 ? Math.min(100, Math.round((totalRaised / totalTarget) * 100)) : 0;

  return (
    <section id="campaigns-overview" className="py-20 bg-[#FAF9F6] border-t border-stone-200/60 relative overflow-hidden z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#003B5C] via-[#04324D] to-[#021B2A] rounded-3xl p-8 sm:p-12 text-white shadow-xl border border-white/10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-teal-400/10 blur-3xl pointer-events-none" />
          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10 text-left">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#2DD4BF] font-mono text-[11px] font-bold uppercase tracking-wider border border-white/10">
                <Heart className="w-3.5 h-3.5 fill-current" />
                {razorpayConfig.badge || "Active Campaigns"}
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                {razorpayConfig.title || "Fuel Grassroots Coastal Change"}
              </h2>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-sans max-w-2xl">
                {razorpayConfig.subtitle}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentView("campaigns");
                    window.location.hash = "#campaigns";
                  }}
                  className="group inline-flex items-center gap-2.5 bg-[#14B8A6] hover:bg-[#2DD4BF] text-[#00263C] font-display font-bold text-xs sm:text-sm tracking-wider px-7 py-3.5 rounded-2xl transition-all shadow-md active:scale-95 uppercase cursor-pointer"
                >
                  <span>Explore All Campaigns</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-300">
                  <ShieldCheck className="w-4 h-4 text-[#2DD4BF]" />
                  Section 80G &amp; Razorpay Verified
                </span>
              </div>
            </div>

            {campaigns.length > 0 && (
              <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-300 block">
                      Total Mobilized
                    </span>
                    <span className="font-display font-extrabold text-3xl text-white">
                      {formatINR(totalRaised)}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-[#2DD4BF]/20 text-[#2DD4BF] font-mono text-xs font-bold">
                    {overallPct}% of Goal
                  </span>
                </div>
                <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#E8935A] rounded-full transition-all duration-700"
                    style={{ width: `${overallPct}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1 text-xs font-mono text-stone-200 border-t border-white/10">
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase">Initiatives</span>
                    <span className="font-bold text-sm">{campaigns.length} Active</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase">Supporters</span>
                    <span className="font-bold text-sm">{totalSupporters}+ Donors</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Dedicated Campaigns Page — inspired by clear impact accountability,
 * crafted in Two-Thirds coastal aesthetic with full WordPress & Razorpay support.
 */
function CampaignsPage({ setCurrentView }: { setCurrentView: (view: string) => void }) {
  const campaigns = useSyncExternalStore(
    subscribeNoop,
    getClientCampaignsSnapshot,
    () => defaultCampaigns
  );
  const razorpayConfig = useSyncExternalStore(
    subscribeNoop,
    getClientRazorpayConfigSnapshot,
    () => defaultRazorpayConfig
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeCampaignModal, setActiveCampaignModal] = useState<Campaign | null>(null);

  useEffect(() => {
    if (!activeCampaignModal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCampaignModal(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [activeCampaignModal]);

  const categories = ["All", ...Array.from(new Set(campaigns.map((c) => c.category || "Community")))];
  const filteredCampaigns =
    selectedCategory === "All"
      ? campaigns
      : campaigns.filter((c) => (c.category || "Community") === selectedCategory);

  const totalRaised = campaigns.reduce((sum, c) => sum + (Number(c.raisedAmount) || 0), 0);
  const totalTarget = campaigns.reduce((sum, c) => sum + Math.max(1, Number(c.targetAmount) || 0), 0);
  const totalSupporters = campaigns.reduce((sum, c) => sum + (Number(c.donorCount) || 0), 0);
  const overallPct = totalTarget > 0 ? Math.min(100, Math.round((totalRaised / totalTarget) * 100)) : 0;

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-stone-800 pb-24">
      <span id="crowdfunding" className="sr-only" aria-hidden="true" />

      {/* 1. Immersive Hero Banner */}
      <section className="relative h-[54vh] sm:h-[62vh] flex items-center justify-center overflow-hidden bg-[#003B5C]">
        <img
          src={coastalCommunityHero}
          alt="Two-Thirds Active Community Campaigns"
          className="absolute inset-0 w-full h-full object-cover opacity-30 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#021B2A] via-[#003B5C]/75 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 pb-10">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 text-[#2DD4BF] font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md"
          >
            <Heart className="w-3.5 h-3.5 fill-current" />
            {razorpayConfig.badge || "Active Campaigns"}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight uppercase"
          >
            {razorpayConfig.title || "Fuel Grassroots Coastal Change"}
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="h-1 bg-secondary mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-stone-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans font-medium"
          >
            {razorpayConfig.subtitle}
          </motion.p>
        </div>
      </section>

      {/* 2. Highlight Impact & Progress Summary Card */}
      {campaigns.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
          <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xl p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center text-left">
            <div className="md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#B24C35] block mb-1">
                    Combined Campaign Progress
                  </span>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#003B5C]">
                      {formatINR(totalRaised)}
                    </span>
                    <span className="text-xs sm:text-sm text-stone-500 font-sans">
                      raised towards {formatINR(totalTarget)} total goal
                    </span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] font-mono text-xs font-bold">
                  {overallPct}% Funded
                </span>
              </div>

              <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden border border-stone-200/60">
                <div
                  className="h-full bg-gradient-to-r from-[#003B5C] via-[#155E75] to-[#14B8A6] rounded-full transition-all duration-700"
                  style={{ width: `${overallPct}%` }}
                />
              </div>

              <p className="text-xs text-stone-500 font-mono">
                Backed by <strong className="text-[#003B5C]">{totalSupporters}+ supporters</strong> across{" "}
                <strong className="text-[#003B5C]">{campaigns.length} active initiatives</strong>
              </p>
            </div>

            <div className="md:col-span-5 md:border-l border-stone-100 md:pl-6 space-y-3">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#14B8A6] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-display font-bold text-sm text-[#003B5C] block">
                    Verified Direct Giving
                  </span>
                  <p className="text-xs text-stone-500 leading-relaxed font-sans">
                    Checkout via Razorpay with Section 80G tax-exemption eligibility (Section 8 NGO).
                  </p>
                </div>
              </div>
              <a
                href="#campaigns-grid"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("campaigns-grid")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#003B5C] hover:bg-[#004E7A] text-white font-display font-bold text-xs tracking-wider px-5 py-3 rounded-xl transition-all shadow-sm uppercase"
              >
                <span>Choose an Initiative Below</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 3. Active Campaigns Filter & Cards Grid */}
      <section id="campaigns-grid" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
            Support a Cause
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
            Active Initiatives Seeking Your Backing
          </h2>
          <div className="w-16 h-1 bg-[#B24C35] mx-auto rounded-full" />
        </div>

        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-display font-bold tracking-wide transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#003B5C] text-white shadow-sm"
                    : "bg-white text-stone-600 border border-stone-200 hover:border-[#003B5C]/40 hover:text-[#003B5C]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filteredCampaigns.length === 0 ? (
          <div className="bg-white rounded-3xl border border-stone-200/70 p-10 max-w-2xl mx-auto text-center space-y-4 shadow-xs">
            <Target className="w-10 h-10 text-[#003B5C]/40 mx-auto" />
            <h3 className="font-display font-bold text-xl text-[#003B5C]">
              No Active Campaigns in This Category
            </h3>
            <p className="text-sm text-stone-600">
              Explore all active coastal initiatives or get in touch with our team to support ongoing programmes.
            </p>
            {campaigns.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="inline-flex items-center gap-2 bg-[#003B5C] text-white font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl cursor-pointer"
              >
                Show All Campaigns
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {filteredCampaigns.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                defaultButtonId={razorpayConfig.defaultButtonId}
                onSelect={setActiveCampaignModal}
              />
            ))}
          </div>
        )}
      </section>

      {/* 4. Transparent Allocation & Resource Breakdown */}
      {campaigns.some((c) => c.impactItems && c.impactItems.length > 0) && (
        <section className="py-16 bg-white border-y border-stone-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
                Impact Breakdown
              </span>
              <h2 className="font-display font-bold text-3xl text-[#003B5C]">
                Where Every Rupee Goes
              </h2>
              <div className="w-14 h-1 bg-[#14B8A6] mx-auto rounded-full" />
              <p className="text-stone-600 text-sm font-sans">
                Tangible resources funded across our active coastal programmes.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-left">
              {campaigns
                .filter((c) => c.impactItems && c.impactItems.length > 0)
                .map((camp) => (
                  <div
                    key={`breakdown-${camp.id}`}
                    className="bg-[#FAF9F6] rounded-3xl p-7 border border-stone-200/80 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#B24C35]">
                        {camp.category}
                      </span>
                      <h3 className="font-display font-bold text-lg text-[#003B5C] leading-snug">
                        {camp.title}
                      </h3>
                      <div className="pt-2 space-y-2.5">
                        {camp.impactItems?.map((item, idx) => (
                          <div
                            key={idx}
                            className="bg-white rounded-xl p-3.5 border border-stone-200/70 flex items-start gap-2.5 text-xs text-stone-700 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs font-mono">
                      <span className="text-stone-500">Target: {formatINR(camp.targetAmount)}</span>
                      <button
                        type="button"
                        onClick={() => setActiveCampaignModal(camp)}
                        className="text-[#003B5C] hover:text-[#B24C35] font-bold uppercase cursor-pointer"
                      >
                        Support →
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Open & Accountable + Institutional / CSR Partnerships CTA */}
      <section className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-8 items-stretch text-left">
          <div className="md:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-stone-200/80 shadow-sm space-y-5">
            <span className="inline-block text-[#B24C35] font-mono text-xs font-bold uppercase tracking-widest">
              Open &amp; Accountable
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#003B5C] leading-tight">
              Transparent Reporting for Every Initiative
            </h3>
            <p className="text-stone-600 text-sm leading-relaxed font-sans">
              Two-Thirds Community Foundation operates as a registered Section 8(1) nonprofit in Kerala. Contributions directed to campaigns are deployed directly into coastal education, livelihood units, and ecological work—with audited tracking and public updates.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2 text-xs text-stone-700">
              <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-stone-200/60 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#003B5C]">Section 8 &amp; 80G Compliant</span>
                  <span className="text-stone-500 font-mono text-[10px]">CIN: U88900KL2026NPL100608</span>
                </div>
              </div>
              <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-stone-200/60 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#003B5C]">CSR Section 135 Ready</span>
                  <span className="text-stone-500 font-mono text-[10px]">Audit-logged institutional grants</span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-gradient-to-br from-[#003B5C] to-[#021B2A] rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2DD4BF] block">
                CSR &amp; Institutional Partners
              </span>
              <h3 className="font-display font-bold text-2xl text-white leading-snug">
                Supporting as a Company or Foundation?
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
                Partner directly with us to sponsor an Educare center, equip women&apos;s cooperatives, or fund CSR coastal programmes.
              </p>
            </div>
            <div className="space-y-3">
              <a
                href="mailto:twothirdsfoundation@gmail.com?subject=Campaign%20%26%20CSR%20Partnership%20Inquiry"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#14B8A6] hover:bg-[#2DD4BF] text-[#00263C] font-display font-bold text-xs tracking-wider px-5 py-3.5 rounded-xl transition-all shadow-md uppercase"
              >
                <span>Write to Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setCurrentView("get-involved");
                  window.location.hash = "#get-involved";
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-display font-bold text-xs tracking-wider px-5 py-3 rounded-xl transition-all border border-white/15 uppercase cursor-pointer"
              >
                <span>Other Ways to Get Involved</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <CampaignDetailsModal
        campaign={activeCampaignModal}
        defaultButtonId={razorpayConfig.defaultButtonId}
        onClose={() => setActiveCampaignModal(null)}
        setCurrentView={setCurrentView}
      />
    </div>
  );
}






// CountUp Component utilizing Framer Motion's useInView
function CountUp({
  target,
  suffix = "",
  duration = 1.2
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(() => {
    if (typeof window === "undefined") {
      return target;
    }
    return 0;
  });
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    const end = target;
    const totalDuration = duration * 1000;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / totalDuration, 1);

      // easeOutQuad curve for a smooth deceleration effect
      const easeProgress = percentage * (2 - percentage);

      setCount(Math.floor(easeProgress * end));

      if (progress < totalDuration) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, target, duration]);

  return <span ref={ref} suppressHydrationWarning={true}>{count}{suffix}</span>;
}

function EducarePage() {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-800">
      {/* 1. Immersive Hero Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden bg-[#003B5C]">
        <img
          src={educareClassroom}
          alt="Coastal Classroom Kerala"
          className="absolute inset-0 w-full h-full object-cover opacity-30 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-[#003B5C]/60 to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md"
          >
            <GraduationCap className="w-3.5 h-3.5 text-secondary" />
            Coastal Educational Initiative
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight"
          >
            EDUCARE
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-secondary mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-stone-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans font-medium"
          >
            Reimagining learning and growth for the children of coastal Perumathura.
          </motion.p>
        </div>
      </section>



      {/* 2. Who We Are Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 items-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-7 space-y-6 text-left"
        >
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider block">
            Our Approach
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
            Nurturing Coastal Potential
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-serif italic bg-white p-6 rounded-2xl border-l-4 border-primary shadow-sm">
            "For the past seven years, we have been on a heartfelt journey to reimagine learning for the children of coastal Perumathura. Our work is built on a simple belief: that education should honour the unique identity, culture, and potential of every student."
          </p>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
            We focus on building strong foundations for our educators, creating a curriculum that feels relevant and validating, and using teaching methods that connect with children's lives. At the heart of our effort is the classroom itself—a space of caring relationships and holistic growth. We assess students in ways that empower them, and we ensure everything we do is woven into the vibrant fabric of the Perumathura community. This integrated approach allows us to provide an education that is transformative, lighting a path forward for our children.
          </p>
        </motion.div>

        {/* Impact Stats Column */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-5 bg-white p-8 rounded-3xl border border-stone-200/60 shadow-lg space-y-6"
        >
          <h3 className="font-display font-bold text-lg text-primary text-left border-b border-stone-100 pb-3">
            Our Direct Impact
          </h3>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1 text-left">
              <span className="block text-3xl sm:text-4xl font-display font-bold text-[#003B5C]">
                <CountUp target={200} suffix="+" />
              </span>
              <span className="block text-[10px] font-mono font-bold text-stone-400 uppercase leading-snug">
                Student Info Sessions
              </span>
            </div>

            <div className="space-y-1 text-left">
              <span className="block text-3xl sm:text-4xl font-display font-bold text-[#003B5C]">
                <CountUp target={250} suffix="+" />
              </span>
              <span className="block text-[10px] font-mono font-bold text-stone-400 uppercase leading-snug">
                Parental Sessions
              </span>
            </div>

            <div className="space-y-1 text-left">
              <span className="block text-3xl sm:text-4xl font-display font-bold text-[#003B5C]">
                <CountUp target={25} />
              </span>
              <span className="block text-[10px] font-mono font-bold text-stone-400 uppercase leading-snug">
                Teacher Training
              </span>
            </div>

            <div className="space-y-1 text-left">
              <span className="block text-3xl sm:text-4xl font-display font-bold text-[#003B5C]">
                <CountUp target={200} suffix="+" />
              </span>
              <span className="block text-[10px] font-mono font-bold text-stone-400 uppercase leading-snug">
                Cultural Events
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Core Principles Section */}
      <section className="py-20 bg-stone-100 border-y border-stone-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
              Methodology
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
              Foundational Principles
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-hidden">
            {[
              {
                title: "Equity and Excellence",
                desc: "Standardizing educational opportunity to bridge socioeconomic disparities, ensuring every student has equal access to quality resources."
              },
              {
                title: "Student-Teacher Relationships",
                desc: "Fostering stable, caring mentorships inside the classroom to provide safety, boost motivation, and build student confidence."
              },
              {
                title: "Identity Development",
                desc: "Integrating maritime folklore and local heritage, helping coastal children take pride in their community identity and background."
              },
              {
                title: "Teaching The Whole Child",
                desc: "Moving beyond basic text memorization to nurture cognitive, physical, creative, and socio-emotional dimensions simultaneously."
              }
            ].map((p, i) => {
              const directionX = (i % 2 === 0) ? -50 : 50;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: directionX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200/40 text-left space-y-3"
                >
                  <div className="w-8 h-8 rounded-full bg-[#E0F2FE] text-primary flex items-center justify-center font-mono font-bold text-xs">
                    0{i + 1}
                  </div>
                  <h4 className="font-display font-bold text-base text-[#003B5C]">{p.title}</h4>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans">{p.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Pillars Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
            Operational Pillars
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
            Our Six Core Programs
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden">
          {[
            {
              title: "Academic Execution",
              desc: "Building deep conceptual understanding through daily immersive tutoring. We employ regular formative checkpoints and targeted annual high-stakes exam strategies. Hands-on science and mathematics workshops transform abstract theory into practical, exciting discovery.",
              badge: "SCHOLASTIC",
              icon: BookOpen
            },
            {
              title: "Holistic Student Enrichment",
              desc: "Unlocking potential outside standard curriculum boundaries. We integrate sports like badminton and Wushu, creative arts circles, and character-building values sessions. Regular field trips transform the world into an interactive, wall-less learning environment.",
              badge: "CREATIVE & PHYSICAL",
              icon: Waves
            },
            {
              title: "Teacher Training",
              desc: "Empowering educators, the heartbeat of our project. We invest deeply in continuous upskilling workshops focusing on advanced pedagogy, curriculum design, outdoor integration, and research documentation, transforming them into innovative facilitators.",
              badge: "CAPACITY BUILDING",
              icon: Anchor
            },
            {
              title: "Strategic Collaboration",
              desc: "Forging critical alliances with leading foundations, CSR efforts, and community networks (such as KIMS CSR, Vakkom Moulavi Foundation, and Haiyya) to secure expertise, shared purpose, and a stable financial foundation for long-term scalability.",
              badge: "ALLIANCES",
              icon: Compass
            },
            {
              title: "Community & Parental Engagement",
              desc: "Bridging the gap between school and home via periodic teacher home visits and parent counseling sessions. We integrate community-wide anti-drug campaigns and child well-being initiatives to build a supportive ecosystem surrounding the student.",
              badge: "ECOSYSTEM",
              icon: LifeBuoy
            },
            {
              title: "Cultural Events",
              desc: "Celebrating heritage and fostering a sense of shared belonging. Festivities like Independence Day, Kerala Piravi, Ramadan, and our Annual Day boost student morale, strengthen community relationships, and establish deep cultural pride.",
              badge: "FESTIVALS",
              icon: Activity
            }
          ].map((pillar, i) => {
            let initialAnim;
            if (i % 3 === 0) {
              initialAnim = { opacity: 0, x: -50 };
            } else if (i % 3 === 1) {
              initialAnim = { opacity: 0, y: 50 };
            } else {
              initialAnim = { opacity: 0, x: 50 };
            }

            return (
              <motion.div
                key={i}
                initial={initialAnim}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: "easeOut" }}
                className="p-8 rounded-3xl border border-stone-200/40 text-left flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-shadow bg-white"
              >
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-md bg-stone-100 text-stone-600">
                    <pillar.icon className="w-3 h-3 text-secondary shrink-0" />
                    {pillar.badge}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#003B5C]">{pillar.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans">{pillar.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="py-16 bg-[#003B5C] text-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto px-4 text-center space-y-6"
        >
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Support Educare's Educational Revolution
          </h2>
          <p className="text-stone-300 text-sm max-w-xl mx-auto leading-relaxed">
            Help us expand our coastal classrooms, fund science workshops, and upskill more teachers. Every contribution fuels direct opportunities for coastal children.
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => {
                window.location.hash = "#contact";
              }}
              className="inline-block bg-secondary hover:bg-secondary-light text-white font-display font-semibold text-xs tracking-wider px-8 py-3 rounded-xl transition-all shadow-md uppercase active:scale-95 cursor-pointer"
            >
              Get In Touch to Support
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

function EnvironmentPage() {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-800">
      {/* 1. Immersive Hero Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden bg-[#0A3D2A]">
        <img
          src={mangroveRestoration}
          alt="Coastal Mangrove Restoration Kerala"
          className="absolute inset-0 w-full h-full object-cover opacity-30 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-[#0A3D2A]/60 to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md"
          >
            <Leaf className="w-3.5 h-3.5 text-secondary" />
            Coastal Ecological Initiative
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight"
          >
            ENVIRONMENT INITIATIVE
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-secondary mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-stone-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans font-medium"
          >
            Empowering the next generation to protect, understand, and cherish our fragile coastal ecosystem.
          </motion.p>
        </div>
      </section>

      {/* 2. Who We Are Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 items-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-7 space-y-6 text-left"
        >
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider block">
            Our Mission
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A3D2A]">
            Restoring Shoreline Resilience
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-serif italic bg-white p-6 rounded-2xl border-l-4 border-emerald-600 shadow-sm">
            "As a coastal village abutting a major city, Perumathura faces multiple challenges of climate change, coastal erosion, and biodiversity loss while simultaneously holding on to a rich ecological and cultural heritage."
          </p>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
            In this context, our work focuses on helping children engage deeply with their environment through nature-immersive tools and modules that make climate and ecological realities tangible while also celebrating the area's unique biodiversity. By weaving together knowledge, history, and local ecology, we aim to foster awareness, care, and stakeholdership rooted in the lived realities of Perumathura.
          </p>
        </motion.div>

        {/* Stats Column */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-5 bg-white p-8 rounded-3xl border border-stone-200/60 shadow-lg space-y-6"
        >
          <h3 className="font-display font-bold text-lg text-emerald-700 text-left border-b border-stone-100 pb-3">
            Ecology & Outreach
          </h3>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1 text-left">
              <span className="block text-3xl sm:text-4xl font-display font-bold text-[#0A3D2A]">
                <CountUp target={3} />
              </span>
              <span className="block text-[10px] font-mono font-bold text-stone-400 uppercase leading-snug">
                Exchange Countries
              </span>
            </div>

            <div className="space-y-1 text-left">
              <span className="block text-3xl sm:text-4xl font-display font-bold text-[#0A3D2A]">
                <CountUp target={200} suffix="+" />
              </span>
              <span className="block text-[10px] font-mono font-bold text-stone-400 uppercase leading-snug">
                Storytelling Youth & Elders
              </span>
            </div>

            <div className="space-y-1 text-left">
              <span className="block text-3xl sm:text-4xl font-display font-bold text-[#0A3D2A]">
                <CountUp target={45} suffix="+" />
              </span>
              <span className="block text-[10px] font-mono font-bold text-stone-400 uppercase leading-snug">
                Shoreline Walks
              </span>
            </div>

            <div className="space-y-1 text-left">
              <span className="block text-3xl sm:text-4xl font-display font-bold text-[#0A3D2A]">
                <CountUp target={800} suffix="+" />
              </span>
              <span className="block text-[10px] font-mono font-bold text-stone-400 uppercase leading-snug">
                Mangroves Planted & Monitored
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Core Pillars (Methodology) Section */}
      <section className="py-20 bg-stone-100 border-y border-stone-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
              Methodology
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A3D2A]">
              Our Ecological Methodology
            </h2>
            <div className="w-16 h-1 bg-emerald-600 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 overflow-hidden">
            {[
              {
                title: "Learning From The Ground",
                desc: "Developing nature-immersive learning tools and outdoor observation modules that translate abstract climate concepts into tangible local realities."
              },
              {
                title: "Weaving Culture",
                desc: "Connecting traditional ecological knowledge (traditional navigation, oceanic forecasts, folklore) with modern climate sciences, bridging generation gaps."
              },
              {
                title: "Empower For Action",
                desc: "Providing coastal youth with the structured framework and confidence to document changes, voice shoreline issues, and participate in active conservation."
              }
            ].map((p, i) => {
              const directionX = i === 0 ? -50 : i === 2 ? 50 : 0;
              const directionY = i === 1 ? 50 : 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: directionX, y: directionY }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200/40 text-left space-y-4 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-mono font-bold text-sm">
                    0{i + 1}
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#0A3D2A]">{p.title}</h4>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans">{p.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.5. Photo Gallery Section */}
      <section className="py-20 bg-white border-b border-stone-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
              Outreach Chronicles
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A3D2A]">
              Coastal Learning in Action
            </h2>
            <div className="w-16 h-1 bg-emerald-600 mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-stone-500 leading-relaxed font-sans max-w-lg mx-auto">
              Real moments of field discovery, shoreline research, and community-guided environmental sessions with children in Perumathura, Kerala.
            </p>
          </div>

          {/* Bento Grid Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Col 1: Spans 2 rows */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
              className="md:row-span-2 h-[350px] md:h-[600px] rounded-3xl overflow-hidden border border-stone-200/50 relative group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <img
                src={envImage1}
                alt="Coastal walks field research session"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 text-left text-white max-w-xs space-y-1">
                <span className="text-[9px] font-mono bg-emerald-600 px-2 py-0.5 rounded text-white font-bold uppercase tracking-wider">Session Highlight</span>
                <h4 className="font-display font-semibold text-sm">Estuary Biodiversity Cataloging</h4>
              </div>
            </motion.div>

            {/* Col 2, Row 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="h-[280px] rounded-3xl overflow-hidden border border-stone-200/50 relative group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <img
                src={envImage3}
                alt="Environmental lesson on the beach"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 text-left text-white max-w-xs space-y-1">
                <span className="text-[9px] font-mono bg-emerald-600 px-2 py-0.5 rounded text-white font-bold uppercase tracking-wider">Shore Classroom</span>
                <h4 className="font-display font-semibold text-sm">Interactive Shoreline Observations</h4>
              </div>
            </motion.div>

            {/* Col 3, Row 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[280px] rounded-3xl overflow-hidden border border-stone-200/50 relative group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <img
                src={envImage4}
                alt="Beach erosion study"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 text-left text-white max-w-xs space-y-1">
                <span className="text-[9px] font-mono bg-emerald-600 px-2 py-0.5 rounded text-white font-bold uppercase tracking-wider">Field Study</span>
                <h4 className="font-display font-semibold text-sm">Coastal Walks Sand Profiling</h4>
              </div>
            </motion.div>

            {/* Col 2, Row 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="h-[280px] rounded-3xl overflow-hidden border border-stone-200/50 relative group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <img
                src={envImage5}
                alt="Climate change curriculum discussion in group"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 text-left text-white max-w-xs space-y-1">
                <span className="text-[9px] font-mono bg-emerald-600 px-2 py-0.5 rounded text-white font-bold uppercase tracking-wider">Peer Collaboration</span>
                <h4 className="font-display font-semibold text-sm">Co-creating Ecology Modules</h4>
              </div>
            </motion.div>

            {/* Col 3, Row 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="h-[280px] rounded-3xl overflow-hidden border border-stone-200/50 relative group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <img
                src={envImage2}
                alt="Fishermen sharing maritime weather lore"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 text-left text-white max-w-xs space-y-1">
                <span className="text-[9px] font-mono bg-emerald-600 px-2 py-0.5 rounded text-white font-bold uppercase tracking-wider">Local Lore</span>
                <h4 className="font-display font-semibold text-sm">Preserving Traditional Forecasting</h4>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. Projects / Initiatives Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
            Programs
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A3D2A]">
            Core Environmental Projects
          </h2>
          <div className="w-16 h-1 bg-emerald-600 mx-auto rounded-full" />
        </div>

        <div className="space-y-12">
          {/* Project 1: Climate Change Curriculum */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl border border-stone-200/60 p-8 md:p-12 shadow-sm grid md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-7 text-left space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-md bg-stone-100 text-stone-600">
                  <Compass className="w-3 h-3 text-secondary shrink-0" />
                  GINTL INTERNATIONAL INITIATIVE
                </span>
                <h3 className="font-display font-bold text-2xl text-[#0A3D2A]">
                  Climate Change Curriculum
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed font-sans">
                  Funded by the Global Innovation Network for Teaching and Learning (GINTL), this initiative explores how teachers perceive their role in advancing climate crisis awareness. It establishes a strong collaboration between India, Ghana, and Finland, using Finland's education expertise as a valuable reference point.
                </p>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  By exchanging teaching tools and modules, the program integrates direct climate actions and regional realities into school curricula, empowering teachers to nurture ecological responsibility across continents.
                </p>
              </div>
              <div className="border-t border-stone-100 pt-6 space-y-3">
                <h4 className="font-display font-semibold text-[#0A3D2A] text-sm">Key Focus Areas:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Cross-continental pedagogy sharing (Finland, India, Ghana)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Integrating climate reality into national/local curricula</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Strengthening school teacher capacities in climate science</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:col-span-5 h-72 md:h-96 w-full rounded-2xl overflow-hidden shadow-md border border-stone-100 relative group">
              <img
                src={envImage5}
                alt="Climate change curriculum discussion"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Project 2: Sea Voices Workshop */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl border border-stone-200/60 p-8 md:p-12 shadow-sm grid md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-5 h-72 md:h-96 w-full rounded-2xl overflow-hidden shadow-md border border-stone-100 relative group md:order-1">
              <img
                src={envImage2}
                alt="Sea Voices Storytelling Workshop"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
            <div className="md:col-span-7 text-left space-y-6 md:order-2">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-md bg-stone-100 text-stone-600">
                  <Anchor className="w-3 h-3 text-[#B24C35] shrink-0" />
                  CLIMATE WEEK 2025 SPECIAL
                </span>
                <h3 className="font-display font-bold text-2xl text-[#0A3D2A]">
                  Sea Voices Storytelling Workshop
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed font-sans">
                  Conducted during Climate Week 2025, Sea Voices is a storytelling space connecting generations. It brings veteran fishermen together with youth to share rich traditional maritime knowledge—like sky-reading, wind directions, and fish breeding tracks.
                </p>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Through drawing, creative writing, and intergenerational shoreline walks, young participants learn first-hand about sea surges, heat stress, and shifts in coastal ecology, ensuring centuries-old coastal wisdom is not lost to modernization.
                </p>
              </div>
              <div className="border-t border-stone-100 pt-6 space-y-3">
                <h4 className="font-display font-semibold text-[#0A3D2A] text-sm">Workshop Highlights:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Intergenerational dialogue (fishing elders & coastal youth)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Traditional navigation and fish migration weather wisdom</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Documenting change via storytelling, art, and shoreline walks</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Project 3: The Coastal Walk Program */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl border border-stone-200/60 p-8 md:p-12 shadow-sm text-left space-y-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stone-100 pb-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-md bg-stone-100 text-stone-600">
                  <Waves className="w-3 h-3 text-[#003B5C] shrink-0" />
                  FIELD EXPERIENCE
                </span>
                <h3 className="font-display font-bold text-2xl text-[#0A3D2A]">
                  The Coastal Walk Program
                </h3>
              </div>
              <p className="text-stone-500 text-xs font-semibold font-mono uppercase tracking-widest bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-100">
                TRANSFORMING HOW CHILDREN VALUE THEIR SHORELINE
              </p>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-4">
                <p className="text-sm text-stone-600 leading-relaxed font-sans">
                  The Coastal Walk is a hands-on structured journey that transforms passive ocean observation into active, research-based understanding. Recognizing the threats of beach erosion, plastic pollution, and habitat degradation at their doorstep, this program equips children with tools to explore their local marine ecosystem.
                </p>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Through seasonal shoreline walks, students gather water samples, catalog local estuary biodiversity, track changes in sand dunes, and identify invasive species, turning the beach into a living science lab.
                </p>
              </div>
              <div className="md:col-span-5 h-48 md:h-56 rounded-2xl overflow-hidden shadow-sm border border-stone-100 relative group">
                <img
                  src={envImage6}
                  alt="Coastal walk shoreline activities"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 pt-4">
              <div className="p-6 bg-stone-50 rounded-2xl border border-stone-100 space-y-2 hover:bg-stone-100/50 transition-colors">
                <span className="text-xs font-mono font-bold text-emerald-700 tracking-wider uppercase block">Step 1: Learn</span>
                <h4 className="font-display font-semibold text-stone-800 text-sm">Coastal Ecology & Geology</h4>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Equipping children with scientific knowledge on wave dynamics, tide patterns, soil compositions, and marine species classification.
                </p>
              </div>

              <div className="p-6 bg-stone-50 rounded-2xl border border-stone-100 space-y-2 hover:bg-stone-100/50 transition-colors">
                <span className="text-xs font-mono font-bold text-emerald-700 tracking-wider uppercase block">Step 2: Connect</span>
                <h4 className="font-display font-semibold text-stone-800 text-sm">Local Stories & Heritage</h4>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Sharing local history, fishing folklore, and cultural roots of maritime communities to foster an intimate, personal connection to the place.
                </p>
              </div>

              <div className="p-6 bg-stone-50 rounded-2xl border border-stone-100 space-y-2 hover:bg-stone-100/50 transition-colors">
                <span className="text-xs font-mono font-bold text-emerald-700 tracking-wider uppercase block">Step 3: Act</span>
                <h4 className="font-display font-semibold text-stone-800 text-sm">Conservation & Solutions</h4>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Highlighting challenges like erosion and pollution, and empowering kids with practical tools to monitor shores, document microplastics, and drive change.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="py-16 bg-[#0A3D2A] text-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto px-4 text-center space-y-6"
        >
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Support the Coastal Environmental Initiative
          </h2>
          <p className="text-stone-300 text-sm max-w-xl mx-auto leading-relaxed">
            Your contributions help purchase research modules, finance shoreline walks, and scale international climate exchange curriculums for vulnerable fishing youth.
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => {
                window.location.hash = "#contact";
              }}
              className="inline-block bg-secondary hover:bg-secondary-light text-white font-display font-semibold text-xs tracking-wider px-8 py-3 rounded-xl transition-all shadow-md uppercase active:scale-95 cursor-pointer"
            >
              Get In Touch to Support
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

function GetInvolvedPage() {
  const internships = [
    {
      title: "Data Analyst Intern",
      description: "Transform raw data into actionable insights that drive our mission forward.",
      link: "https://drive.google.com/file/d/1TK9RZmn3Lq_iqF445McTvS5uQKem5Hok/view?usp=drive_link",
      icon: Activity,
      color: "border-sky-300 hover:border-sky-500",
      iconBg: "bg-sky-50 text-sky-600"
    },
    {
      title: "Education Intern",
      description: "Help shape the future by creating engaging learning experiences for the next generation.",
      link: "https://drive.google.com/file/d/11St5XT6q1CKfrNonLUyhYgvBwaCJafm2/view?usp=drive_link",
      icon: BookOpen,
      color: "border-teal-300 hover:border-teal-500",
      iconBg: "bg-teal-50 text-teal-600"
    },
    {
      title: "Health Intern",
      description: "Champion community well-being and contribute to impactful public health initiatives.",
      link: "https://drive.google.com/file/d/1eQOdKbbIemivp1KFhPTyZZzBjkk-dLS7/view?usp=drive_link",
      icon: LifeBuoy,
      color: "border-red-300 hover:border-red-500",
      iconBg: "bg-red-50 text-red-600"
    },
    {
      title: "Livelihood Intern",
      description: "Empower individuals and communities by developing sustainable skills and economic opportunities.",
      link: "https://drive.google.com/file/d/1Lm2RXmpwoysKzJSLEPsmhagHI6oekd12/view?usp=drive_link",
      icon: Fish,
      color: "border-amber-300 hover:border-amber-500",
      iconBg: "bg-amber-50 text-amber-600"
    },
    {
      title: "Culture Research Intern",
      description: "Become a storyteller for heritage, helping to document and preserve unique cultural traditions.",
      link: "https://drive.google.com/file/d/10R3m2Q9GjGR_w73rsmbETnp1mqxABfg3/view?usp=drive_link",
      icon: Compass,
      color: "border-indigo-300 hover:border-indigo-500",
      iconBg: "bg-indigo-50 text-indigo-600"
    },
    {
      title: "Research Intern - Women Empowerment",
      description: "Investigate, analyze, and advocate for solutions that advance gender equality and women’s rights.",
      link: "https://drive.google.com/file/d/1lOzsfqv92BB4fOR8TnXiM9MvuetXqyPv/view?usp=drive_link",
      icon: Anchor,
      color: "border-rose-300 hover:border-rose-500",
      iconBg: "bg-rose-50 text-rose-600"
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 pb-24 font-sans selection:bg-primary-container selection:text-primary">
      
      {/* 1. Hero Banner */}
      <section className="relative h-[45vh] sm:h-[55vh] flex items-center justify-center overflow-hidden bg-[#0A3B5C]">
        <img
          src={coastalEducation}
          alt="Get Involved Kerala coast"
          className="absolute inset-0 w-full h-full object-cover opacity-20 filter brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-[#0A3B5C]/75 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <LifeBuoy className="w-3.5 h-3.5 text-secondary" />
            Support Our Work
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight uppercase">
            Get Involved
          </h1>
          <div className="h-1 bg-secondary mx-auto rounded-full w-20" />
          <p className="text-stone-200 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-sans font-medium">
            Join hands with us to build resilient, educated, and empowered coastal communities.
          </p>
        </div>
      </section>

      {/* 2. Three Modes of Engagement */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Mode 1: Partnerships */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono font-bold text-[#0A5F8F] uppercase tracking-widest block">01 / Collaboration</span>
            <h2 className="font-display font-bold text-3xl text-primary leading-tight">
              Institutional Partnerships
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              We collaborate with healthcare institutions, CSR programs, research centers, and local Panchayats to implement community development models. A prime example is our long-term collaboration with **KIMS Health**, which has powered our digital literacy, webinars, and diagnostic infrastructure.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              If your organization is looking to partner on evidence-based programs in education, public health, women's cooperatives, or coastal resilience, we'd love to hear from you.
            </p>
            <div className="pt-2">
              <a
                href="mailto:twothirdsfoundation@gmail.com?subject=Institutional%20Partnership%20Inquiry"
                className="inline-block bg-primary hover:bg-primary-light text-white font-display font-semibold text-xs tracking-wider px-6 py-3 rounded-xl transition-all shadow-md active:scale-95 uppercase"
              >
                Partner With Us
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
            <h4 className="font-display font-bold text-[#0A5F8F] text-sm uppercase tracking-wider">How we partner:</h4>
            <ul className="space-y-3 text-xs text-stone-600 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-[#0A5F8F] font-bold">•</span>
                <span>**CSR Funding Linkages**: Aligning corporate social responsibility initiatives with actual, verified grassroots needs.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0A5F8F] font-bold">•</span>
                <span>**Knowledge & Research**: Collaborating with universities to gather household survey data and socio-economic evidence.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0A5F8F] font-bold">•</span>
                <span>**Resource Mobilization**: Co-developing infrastructure like local study centers, primary clinics, and digital libraries.</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-stone-200/60" />

        {/* Mode 2: Volunteer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          <div className="lg:col-span-5 bg-[#003B5C] text-white p-8 rounded-3xl shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full pointer-events-none" />
            <h4 className="font-display font-bold text-secondary text-sm uppercase tracking-wider">Volunteer Opportunities:</h4>
            <div className="space-y-4 text-xs text-stone-200">
              <div>
                <span className="block font-bold text-white mb-1">🎓 Evening Tutor</span>
                <p>Support primary and middle school students in our village Educare centers with foundational literacy and math.</p>
              </div>
              <div>
                <span className="block font-bold text-white mb-1">🌱 Climate & Coast Steward</span>
                <p>Help lead shoreline nature-immersive workshops and local mangrove planting drives for kids.</p>
              </div>
              <div>
                <span className="block font-bold text-white mb-1">👩 SHG Mobilizer</span>
                <p>Assist in digital banking literacy drives and cooperative value-addition facilities for women.</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono font-bold text-[#E07A5F] uppercase tracking-widest block">02 / Grassroots Action</span>
            <h2 className="font-display font-bold text-3xl text-primary leading-tight">
              Become a Volunteer
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              We started as a small, informal volunteer group in 2018. Over the years, it is the dedication of community members that has driven our educational and welfare support.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Whether you can contribute a few hours a week to tutor children, support our diagnostic camps, or offer design, translation, or digital expertise, your presence counts.
            </p>
            <div className="pt-2">
              <a
                href="mailto:twothirdsfoundation@gmail.com?subject=Volunteer%20Registration"
                className="inline-block bg-[#E07A5F] hover:bg-[#E07A5F]/95 text-white font-display font-semibold text-xs tracking-wider px-6 py-3 rounded-xl transition-all shadow-md active:scale-95 uppercase"
              >
                Sign Up as a Volunteer
              </a>
            </div>
          </div>
        </div>

        <hr className="border-stone-200/60" />

        {/* Mode 3: Internships */}
        <div className="space-y-12 text-left">
          <div className="space-y-4">
            <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest block">03 / Scholarly Action</span>
            <h2 className="font-display font-bold text-3xl text-primary leading-tight">
              Research &amp; Implementation Internships
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-4xl">
              We offer structured research and implementation internships for qualified students and graduates. This program provides a platform to employ different methodologies to investigate critical issues in coastal welfare, data-driven analysis, and social impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internships.map((intern, idx) => (
              <div
                key={idx}
                className={`bg-white p-8 rounded-3xl border border-stone-200/60 shadow-sm flex flex-col justify-between hover:shadow-md hover:scale-[1.01] transition-all duration-300 ${intern.color}`}
              >
                <div className="space-y-4">
                  <div className={`p-3 rounded-2xl w-fit ${intern.iconBg}`}>
                    <intern.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-primary">{intern.title}</h3>
                  <p className="text-stone-600 text-xs leading-relaxed font-sans">
                    {intern.description}
                  </p>
                </div>
                <div className="pt-6">
                  <a
                    href={intern.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center inline-block bg-primary hover:bg-primary-light text-white font-display font-semibold text-xs tracking-wider py-3 rounded-xl transition-all shadow-sm active:scale-95 uppercase"
                  >
                    Apply for Internship
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mode 4: Active Campaigns */}
        <div className="bg-gradient-to-br from-[#003B5C] to-[#02253A] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[#2DD4BF] font-mono text-[11px] font-bold uppercase tracking-widest">
              <Heart className="w-3.5 h-3.5 fill-current" />
              Active Campaigns &amp; Direct Support
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Contribute to Our Active Grassroots Campaigns
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
              Back specific education, mangrove restoration, and youth livelihood initiatives via Razorpay with Section 80G tax-exemption eligibility.
            </p>
          </div>
          <a
            href="#campaigns"
            className="inline-flex items-center gap-2 bg-[#14B8A6] hover:bg-[#2DD4BF] text-[#00263C] font-display font-bold text-xs tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-md uppercase shrink-0"
          >
            <span>View Campaigns</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </section>
    </div>
  );
}

function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] max-w-sm bg-white p-8 rounded-3xl border border-stone-200/50 shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md hover:border-stone-300 transition-all duration-300 group">
      {/* Member Headshot / Initials badge */}
      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-dashed border-[#155E75] flex items-center justify-center bg-stone-50 transition-transform duration-300 group-hover:scale-105 shrink-0 relative">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="font-display font-bold text-xl text-[#003B5C]">
            {member.initials}
          </span>
        )}
      </div>

      <div className="space-y-1">
        <h3 className="font-display font-bold text-base text-primary">
          {member.name}
        </h3>
        <span className="text-[10px] font-mono font-bold text-secondary uppercase tracking-wider block">
          {member.role}
        </span>
      </div>

      <p className="text-xs text-stone-600 leading-relaxed font-sans">
        {member.bio}
      </p>
    </div>
  );
}

interface GroupedTeamSection {
  key: string;
  title: string;
  description?: string;
  order: number;
  members: TeamMember[];
}

function buildTeamSections(membersList: TeamMember[]): GroupedTeamSection[] | null {
  const indexed = membersList.map((m, idx) => ({ m, idx }));
  indexed.sort((a, b) => {
    const orderA = typeof a.m.order === "number" ? a.m.order : a.idx;
    const orderB = typeof b.m.order === "number" ? b.m.order : b.idx;
    if (orderA !== orderB) return orderA - orderB;
    return a.idx - b.idx;
  });

  const hasAnySection = indexed.some(
    ({ m }) => (Array.isArray(m.sections) && m.sections.length > 0) || Boolean(m.section && m.section.trim())
  );

  if (!hasAnySection) {
    return null;
  }

  const groupMap = new Map<string, GroupedTeamSection>();

  for (const { m } of indexed) {
    const memberSections: TeamSectionMeta[] =
      Array.isArray(m.sections) && m.sections.length > 0
        ? m.sections
        : m.section && m.section.trim()
        ? [
            {
              name: m.section.trim(),
              order: typeof m.sectionOrder === "number" ? m.sectionOrder : 10,
              description: m.sectionDescription
            }
          ]
        : [{ id: "__other__", name: "Team Members", order: 99999 }];

    for (const sec of memberSections) {
      const title = (sec.name || "Team Members").trim();
      const key = sec.id || title.toLowerCase();
      const existing = groupMap.get(key);
      if (existing) {
        existing.members.push(m);
        if (!existing.description && sec.description) {
          existing.description = sec.description;
        }
      } else {
        groupMap.set(key, {
          key,
          title,
          description: sec.description,
          order: typeof sec.order === "number" ? sec.order : 10,
          members: [m]
        });
      }
    }
  }

  return Array.from(groupMap.values()).sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return a.title.localeCompare(b.title);
  });
}

function TeamPage() {
  const membersList = useSyncExternalStore(
    subscribeNoop,
    getClientTeamMembersSnapshot,
    () => teamMembers
  );

  const groupedSections = buildTeamSections(membersList);
  const sortedFlatMembers = [...membersList]
    .map((m, idx) => ({ m, idx }))
    .sort((a, b) => {
      const orderA = typeof a.m.order === "number" ? a.m.order : a.idx;
      const orderB = typeof b.m.order === "number" ? b.m.order : b.idx;
      return orderA !== orderB ? orderA - orderB : a.idx - b.idx;
    })
    .map(({ m }) => m);

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 pb-24 font-sans selection:bg-primary-container selection:text-primary">
      
      {/* Hero Banner */}
      <section className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden bg-[#003B5C]">
        <img
          src={coastalApproachBg}
          alt="Two-Thirds Team Horizon"
          className="absolute inset-0 w-full h-full object-cover opacity-20 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-[#003B5C]/75 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <User className="w-3.5 h-3.5 text-secondary" />
            Our People
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight uppercase">
            Meet the Team
          </h1>
          <div className="h-1 bg-secondary mx-auto rounded-full w-20" />
          <p className="text-stone-200 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-sans font-medium">
            Dedicated social workers, professionals, and researchers working to guide resources straight to community ideas.
          </p>
        </div>
      </section>

      {/* Team Grid / Grouped Headings */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {groupedSections ? (
          <div className="space-y-16">
            {groupedSections.map((group) => (
              <div key={group.key} className="space-y-8">
                <div className="text-center max-w-2xl mx-auto space-y-2.5">
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#003B5C]">
                    {group.title}
                  </h2>
                  <div className="w-12 h-1 bg-secondary mx-auto rounded-full" />
                  {group.description && (
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans pt-1">
                      {group.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-8 items-stretch">
                  {group.members.map((member, i) => (
                    <TeamMemberCard key={`${group.key}-${member.name}-${i}`} member={member} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : sortedFlatMembers.length === 0 ? (
          <p className="text-center text-stone-500 text-sm font-sans py-12">
            No team members are currently listed.
          </p>
        ) : (
          <div className="flex flex-wrap justify-center gap-8 items-stretch">
            {sortedFlatMembers.map((member, i) => (
              <TeamMemberCard key={`${member.name}-${i}`} member={member} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

function WomenEmpowermentPage() {
  const activities = [
    {
      title: "Entrepreneurship & Craft Co-ops",
      description: "Trained 100+ women in producing eco-friendly bags, skillfully linking traditional craftsmanship with environmental sustainability and income generation.",
      icon: Anchor,
      accent: "text-amber-600 bg-amber-50"
    },
    {
      title: "Community Health & Welfare",
      description: "Organizing cancer detection camps and health awareness classes in collaboration with the State Chief Minister's Cancer Detection Programs and Snehita Women's Health Foundation.",
      icon: LifeBuoy,
      accent: "text-red-600 bg-red-50"
    },
    {
      title: "Digital & Financial Literacy",
      description: "Mobilizing micro-savings Self-Help Groups (SHGs) and training women in digital banking (UPI) and micro-enterprise financial management.",
      icon: ShieldCheck,
      accent: "text-teal-600 bg-teal-50"
    },
    {
      title: "Scholastic & Merit Awards",
      description: "Supporting deserving and talented female students to pursue their educational dreams, ensuring long-term progress for families and the shoreline.",
      icon: BookOpen,
      accent: "text-indigo-600 bg-indigo-50"
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800">
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden bg-[#7F1D1D]">
        <img
          src={empowermentWomen}
          alt="Women Empowerment Kerala Coast"
          className="absolute inset-0 w-full h-full object-cover opacity-20 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-[#7F1D1D]/70 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <Anchor className="w-3.5 h-3.5 text-secondary" />
            Coastal Women's Initiative
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            WOMEN'S EMPOWERMENT
          </h1>
          <div className="h-1 bg-secondary mx-auto rounded-full w-20" />
          <p className="text-stone-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-sans font-medium">
            Building economic agency and social resilience for women across coastal Kerala.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-secondary font-mono text-xs font-bold uppercase tracking-wider">
              Womanhood &amp; Solidarity
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary leading-tight">
              Coastal Solidarity: Nurturing Strength on the Shoreline
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
              The life of women in coastal Perumathura is shaped by a complex interplay of environmental vulnerability, economic precarity, and deep-rooted social structures. The collapse of fishing due to climate change has eroded traditional household income, forcing women into insecure, low-wage work while managing heavy domestic responsibilities.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
              Our <strong>Women's Solidarity and Empowerment Initiative</strong> was launched in response to provide economic and social security to women. Since its inception in 2010, this movement has stood as a pillar of strength and support within the community, offering a cooperative voice for women to organize, learn, and grow.
            </p>
          </div>
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm grid grid-cols-2 gap-6 text-center">
            <div className="space-y-2 p-6 rounded-2xl bg-stone-50 border border-stone-100">
              <h3 className="font-display font-extrabold text-4xl text-primary">250+</h3>
              <p className="text-[10px] font-mono uppercase tracking-widest text-stone-500 font-bold">Beneficiaries</p>
            </div>
            <div className="space-y-2 p-6 rounded-2xl bg-stone-50 border border-stone-100">
              <h3 className="font-display font-extrabold text-4xl text-secondary">35+</h3>
              <p className="text-[10px] font-mono uppercase tracking-widest text-stone-500 font-bold">Active Members</p>
            </div>
            <div className="col-span-2 space-y-2 p-6 rounded-2xl bg-stone-50 border border-stone-100">
              <h3 className="font-display font-extrabold text-2xl text-[#0A5F8F]">15 Years</h3>
              <p className="text-[10px] font-mono uppercase tracking-widest text-stone-500 font-bold">of Coastal Solidarity</p>
            </div>
          </div>
        </div>

        {/* Existing Projects Grid */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary">Core Action Areas</h2>
            <div className="w-12 h-1 bg-secondary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {activities.map((act, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-stone-200/60 shadow-sm flex gap-6 items-start">
                <div className={`p-3 rounded-2xl shrink-0 ${act.accent}`}>
                  <act.icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-primary">{act.title}</h3>
                  <p className="text-stone-600 text-xs leading-relaxed font-sans">{act.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Proposed Projects */}
        <div className="bg-[#FFF9E6]/50 border border-amber-200/40 p-8 sm:p-12 rounded-3xl space-y-8 text-left">
          <div className="space-y-3">
            <span className="text-amber-700 font-mono text-xs font-bold uppercase tracking-wider">Proposed Programmes (2026-2027)</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary">Holistic Development Roadmap</h2>
            <p className="text-stone-600 text-sm font-sans max-w-3xl">
              Evidence from our 15 years of work highlights two pressing challenges that we will begin addressing with a comprehensive needs-assessment study in 2026-2027:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Programme 1: Women Led Households */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-amber-100 shadow-sm space-y-4">
              <div className="p-2.5 bg-amber-50 rounded-xl text-amber-700 w-fit">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary">Women Led Households</h3>
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                High divorce rates result in many female-headed households with limited livelihood opportunities (with only a quarter of employed women earning year-round incomes). Guided by these insights, our focus will be to co-create a strategic plan for holistic development—one that addresses economic vulnerability while strengthening the social and emotional resilience of women and their families.
              </p>
            </div>

            {/* Programme 2: Gender Volunteers */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-amber-100 shadow-sm space-y-4">
              <div className="p-2.5 bg-amber-50 rounded-xl text-amber-700 w-fit">
                <Waves className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary">Gender Volunteers</h3>
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                We are building a network of local women trained to serve as the first points of contact, listeners, and guides. As peers, they understand cultural nuances and daily struggles, making their support authentic and effective. These volunteers provide peer-to-peer guidance, identify community needs, connect women to resources, and act as champions of change.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

function AboutUsPage() {
  const pillars = [
    { title: "Education Support", desc: "We set up evening study centres and digital libraries in remote fishing hamlets so kids have a quiet, supportive place to learn and study for board exams." },
    { title: "Women's Micro-Savings", desc: "We help women form self-help groups to start micro-businesses, learn digital banking, and get fair credit without getting trapped by local loan sharks." },
    { title: "Alternative Livelihoods", desc: "We help fishers diversify their income through seaweed farming, cage culture, and modern fish dryers so they don't rely only on unpredictable daily catches." },
    { title: "Ecology & Climate Action", desc: "We teach coastal kids about their local ecosystem, restore mangrove buffers, and help them understand climate changes affecting their shores." }
  ];

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 pb-24 font-sans selection:bg-primary-container selection:text-primary">

      {/* 1. Hero Banner */}
      <section className="relative h-[45vh] sm:h-[55vh] flex items-center justify-center overflow-hidden bg-[#003B5C]">
        <img
          src={coastalApproachBg}
          alt="Coastal Kerala Horizon"
          className="absolute inset-0 w-full h-full object-cover opacity-25 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-[#003B5C]/75 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <Anchor className="w-3.5 h-3.5 text-secondary" />
            Our Identity
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight uppercase">
            About Us
          </h1>
          <div className="h-1 bg-secondary mx-auto rounded-full w-20" />
          <p className="text-stone-200 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-sans font-medium">
            Why we are called Two-Thirds, and the journey that brought us here.
          </p>
        </div>
      </section>

      {/* 2. Why Two-Thirds? Section */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8 relative z-10">
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold text-[#0A5F8F] uppercase tracking-widest block">01 / Our Name</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary leading-tight">
            Why Two-Thirds?
          </h2>
          <div className="w-12 h-1 bg-[#0A5F8F] rounded-full" />
        </div>

        <div className="space-y-6 text-stone-600 text-sm sm:text-base leading-relaxed">
          <p>
            Two-thirds of our planet is covered by oceans. The communities living along the coastlines of Kerala are at the frontlines of this massive marine environment. They have built centuries of knowledge about it — reading the weather, managing the catch, and sustaining the shores.
          </p>
          <p>
            But their lives are also shaped by the unique vulnerabilities of living on these edges. We chose the name **Two-Thirds** to represent our commitment to these coastal communities. We don't bring top-down, outside solutions. We start by listening to the villagers, building on their existing coastal wisdom, and working alongside them to address the challenges they face.
          </p>
        </div>
      </section>

      {/* 3. Vision & Mission Section */}
      <section className="py-20 bg-stone-100 border-y border-stone-200/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-[#003B5C] text-white p-8 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-full pointer-events-none" />
              <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest block">Core Vision</span>
              <h3 className="font-display font-bold text-2xl">Our Vision</h3>
              <p className="text-stone-200 text-sm sm:text-base leading-relaxed font-serif italic">
                "We want to see coastal fishing villages where kids get a fair shot at a great education, families have stable, alternative ways to earn a living, and youth are confident enough to lead their communities."
              </p>
            </div>

            <div className="bg-white border border-stone-200/80 p-8 rounded-3xl shadow-sm space-y-4">
              <span className="text-xs font-mono font-bold text-[#0A5F8F] uppercase tracking-widest block">Action Mission</span>
              <h3 className="font-display font-bold text-2xl text-primary">Our Mission</h3>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                To work directly with villagers to set up community study centers, help women start micro-cooperatives, diversify income streams for fishers, and protect local shorelines—all by building on what the community already knows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Focus Pillars Section */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest block">02 / What We Do</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary leading-tight">
            Strategic Focus Areas
          </h2>
          <div className="w-12 h-1 bg-secondary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200/40 shadow-sm flex gap-4 items-start">
              <div className="w-8 h-8 rounded-lg bg-stone-50 flex items-center justify-center font-mono text-xs font-bold text-[#0A5F8F] shrink-0">
                0{idx + 1}
              </div>
              <div className="space-y-1.5">
                <h4 className="font-display font-bold text-sm text-[#003B5C]">{pillar.title}</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Founder's Note Section */}
      <section className="py-20 bg-stone-900 text-white border-t-8 border-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8">
          <div className="space-y-4 text-center">
            <span className="inline-block text-secondary font-mono text-xs font-bold uppercase tracking-wider">
              From the Founder
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Founder's Note
            </h2>
            <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
          </div>

          <div className="bg-white/5 p-8 rounded-3xl border border-white/5 space-y-6 text-stone-300 text-sm sm:text-base leading-relaxed">
            <p>
              This initiative started very simply back in **2018**. I began visiting the coastal wards of Chirayinkeezhu, Azhoor, and Kadinamkulam, and noticed how many kids from fishing families were dropping out of school because the standard educational system didn't fit their seasonal lives.
            </p>
            <p>
              Together with a small team of local volunteers, we started sitting down with these kids in the evenings, helping them study for public exams, and talking to their parents. For eight years, we did this voluntarily, running study groups, guidance camps, and supporting households through the pandemic.
            </p>
            <p>
              In **2026**, we incorporated as a Section 8 non-profit company. This isn't a new direction—it's just a formal way to protect the trust we've built, establish permanent learning centers, and expand our work to more shores. Two-Thirds is, and always will be, a community-first initiative built from the ground up.
            </p>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="block font-bold text-white text-sm">Ahmed Sajid</span>
                <span className="block text-xs text-stone-400">Founder & Director, Two-Thirds Community Foundation</span>
              </div>
              <span className="bg-secondary/20 text-secondary text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Est. 2018 • Incorporated 2026
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

interface HomePageProps {
  setCurrentView: (view: string) => void;
  areas: FocusArea[];
}

function HomePage({ setCurrentView, areas }: HomePageProps) {
  // Programs Split-Showcase State
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  // Smooth compositor-level parallax text without causing whole-page React re-renders on scroll
  const { scrollY } = useScroll();
  const yTextParallax = useTransform(scrollY, [0, 500], [0, -140]);
  const textOpacityParallax = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <div className="relative w-full bg-[#FAF9F6]">
      {/* 2. Hero Banner */}
      <div className="relative w-full min-h-[92vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#0d1f2d]">
        {/* Background Image */}
        <img
          src={heroBackground}
          alt="Sunset coastal waves"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Soft cinematic dark gradient to make white text pop */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1f2d]/55 via-[#0d1f2d]/25 to-[#0d1f2d]/40 z-10" />

        {/* Hero Content Layer (Parallax animated on compositor via Framer Motion without React re-renders) */}
        <motion.div 
          style={{ y: yTextParallax, opacity: textOpacityParallax }}
          className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-32 pb-12 space-y-6 pointer-events-none"
        >
          <h1 
            style={{ textShadow: "0 4px 16px rgba(0,0,0,0.65), 0 8px 32px rgba(0,0,0,0.4)" }}
            className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.15]"
          >
            For the <span className="text-white italic font-display font-extrabold">Two-Thirds</span> <br />
            who deserve better.
          </h1>
        </motion.div>

        {/* Wave Splash Foam Divider (Sitting seamlessly at the bottom of Hero, cresting into the ocean and merging into the white About section below) */}
        <div className="relative w-full z-20 pointer-events-none select-none -mb-[1px]">
          <img
            src={waveSplash}
            alt="Wave Splash Foam Divider"
            className="w-full h-[120px] sm:h-[180px] md:h-[220px] lg:h-[260px] object-fill pointer-events-none block"
            style={{ filter: "drop-shadow(0px -8px 12px rgba(255,255,255,0.4))" }}
          />
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="relative z-10 w-full bg-[#FAF9F6]">

        {/* 4. About Section */}
        <section id="about" className="py-24 bg-white relative overflow-hidden z-20">
          {/* Decorative fish-school illustrations in the background edges */}
          <div className="absolute top-10 left-10 w-72 h-72 opacity-[0.12] pointer-events-none select-none text-stone-400 z-0">
            <svg className="w-full h-full fill-current" viewBox="0 0 200 200">
              <g transform="translate(10, 40) rotate(-15) scale(0.7)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(30, 32) rotate(-10) scale(0.8)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(55, 30) rotate(-5) scale(0.9)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(82, 35) rotate(5) scale(1)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(108, 48) rotate(15) scale(1.1)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(130, 68) rotate(25) scale(1.1)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(148, 92) rotate(35) scale(1)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(20, 62) rotate(-12) scale(0.7)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(42, 55) rotate(-7) scale(0.8)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(68, 55) rotate(0) scale(0.9)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(92, 62) rotate(10) scale(1)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(115, 78) rotate(20) scale(1)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
            </svg>
          </div>

          <div className="absolute bottom-10 right-10 w-72 h-72 opacity-[0.12] pointer-events-none select-none text-stone-400 z-0">
            <svg className="w-full h-full fill-current transform scale-x-[-1]" viewBox="0 0 200 200">
              <g transform="translate(15, 45) rotate(-20) scale(0.7)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(38, 38) rotate(-15) scale(0.8)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(62, 38) rotate(-5) scale(0.9)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(88, 45) rotate(8) scale(1)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(112, 60) rotate(22) scale(1)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
              <g transform="translate(132, 82) rotate(32) scale(0.9)">
                <path d="M0,5 C3,2 8,2 10,5 C8,8 3,8 0,5 Z M10,5 L13,3 L13,7 Z" />
              </g>
            </svg>
          </div>

          {/* Floating birds in flight (Subtle backdrop illustration, absolutely positioned) */}
          <div className="absolute top-8 right-8 md:top-12 md:right-16 w-36 sm:w-48 md:w-60 opacity-40 select-none pointer-events-none z-0">
            <img
              src={elementsCrow}
              alt="Coastal birds in flight"
              className="w-full h-auto"
            />
            <div className="mt-1.5 font-mono text-[8px] text-stone-400/70 tracking-wider uppercase text-right">
              Coastal Birds in Flight
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-10">
            <div className="space-y-6 max-w-3xl mx-auto">
              <span className="font-mono text-xs font-bold tracking-widest text-[#e8935a] uppercase block">
                ABOUT US
              </span>
              <h2 className="font-display font-light text-4xl sm:text-5xl text-[#003B5C] tracking-tight">
                About Two-Thirds
              </h2>
              <div className="w-12 h-[1px] bg-[#003B5C]/20 mx-auto" />
              
              <div className="space-y-4 font-sans text-stone-600 text-base sm:text-lg md:text-xl leading-relaxed py-4">
                <p>
                  Two-thirds of our world is ocean, connecting people, places, and ways of life. Inspired by this connection, Two-Thirds Community Foundation works alongside coastal communities, building on years of engagement and shared learning.

Through education, health, sustainable livelihoods, and environmental stewardship, we bring together people, knowledge, and ideas to nurture community-led change and shape a more equitable and sustainable future.
                </p>
                
              </div>

              <div className="pt-4">
                <a
                  href="#about-us"
                  onClick={() => setCurrentView("about-us")}
                  className="group inline-flex items-center gap-2 text-[#003B5C] font-mono tracking-widest text-xs font-bold border-b border-[#003B5C]/20 pb-1.5 hover:border-[#003B5C] transition-all uppercase cursor-pointer"
                >
                  READ OUR FULL STORY →
                </a>
              </div>
            </div>
          </div>
        </section>

      {/* 4.5. Approach Section (Immersive full-width banner inspired by Dakshin.org) */}
      <section
        className="relative py-28 text-white overflow-hidden text-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${coastalApproachBg})` }}
      >
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-[#1A2D37]/75 mix-blend-multiply z-0" />

        {/* Subtle decorative top and bottom gradients */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#FAF9F6]/10 to-transparent pointer-events-none z-1" />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-primary/20 to-transparent pointer-events-none z-1" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <span className="inline-block text-[#2DD4BF] font-mono text-lg sm:text-2xl font-extrabold uppercase tracking-widest">
            Our Approach
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight leading-tight max-w-2xl mx-auto">
            Leveraging simultaneous environmental &amp; community benefits
          </h2>
          <div className="w-12 h-1 bg-[#2DD4BF] mx-auto rounded-full" />
          <p className="text-stone-100 text-sm sm:text-base md:text-lg leading-relaxed font-sans max-w-3xl mx-auto font-medium">
            Two-Thirds aims to secure local ecosystems and build community-wellbeing through integrated, grassroots-led models. We combine traditional marine wisdom with modern research to address environmental and livelihood concerns—working hand-in-hand with coastal panchayats, fishing families, and local youth to co-design active resilience.
          </p>
        </div>
      </section>

      {/* 3. Stats Section (Impact Section) */}
      <section className="bg-primary text-white py-16 relative overflow-hidden">
        {/* Abstract waves backdrop */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.4),transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">

            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-[#2DD4BF]">
                <CountUp target={8} suffix="+" />
              </h3>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#E0F2FE]/80">Years of Local trust</p>
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-[#2DD4BF]">
                <CountUp target={10} suffix="+" />
              </h3>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#E0F2FE]/80">Collaborations</p>
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-[#2DD4BF]">
                <CountUp target={5} suffix="+" />
              </h3>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#E0F2FE]/80">Hamlets Co-Created</p>
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-[#2DD4BF]">
                <CountUp target={120} suffix="+" />
              </h3>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#E0F2FE]/80">Women Mentored</p>
            </div>

            <div className="grid col-span-2 md:col-span-1 place-content-center pt-2 md:pt-0">
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-[#2DD4BF]">
                  <CountUp target={600} suffix="+" />
                </h3>
                <p className="text-[10px] uppercase font-mono tracking-widest text-[#E0F2FE]/80">Students Guided</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3.5. Community Space Section (Simplified Overview for Home Page) */}
      <section
        id="community-space"
        className="py-20 bg-[#FAF9F6] relative overflow-hidden z-20 border-t border-stone-200/60 text-[#1A2D37]"
      >
        {/* Ambient atmospheric glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.06),transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(232,147,90,0.07),transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 font-mono text-[11px] font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              Community Space
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#003B5C] tracking-tight leading-tight">
              Where All Threads Connect
            </h2>
            <div className="w-16 h-1 bg-[#E8935A] mx-auto rounded-full" />
            <p className="text-stone-600 text-sm sm:text-base md:text-lg leading-relaxed font-sans">
              A dedicated community space focused on education and upliftment—serving as a shared library, a venue for weekend discussions, and the local hub that anchors all our programmes.
            </p>
          </div>

          {/* 4 Crisp Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Pillar 1 */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-[#E8935A] group-hover:bg-[#E8935A] group-hover:text-white transition-colors duration-300">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-lg text-[#003B5C]">
                  Education &amp; Upliftment
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Focused space for evening classes, student mentoring, skill workshops, and upliftment programmes for families and youth.
                </p>
              </div>
              <div className="pt-4 mt-3 border-t border-stone-100 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700">
                Learning &amp; Growth
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200/60 flex items-center justify-center text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white transition-colors duration-300">
                  <Library className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-lg text-[#003B5C]">
                  Community Library
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Quiet tables and shared bookshelves with school books, stories, and newspapers for students and local readers.
                </p>
              </div>
              <div className="pt-4 mt-3 border-t border-stone-100 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-700">
                Reading &amp; Study
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200/60 flex items-center justify-center text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white transition-colors duration-300">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-lg text-[#003B5C]">
                  Weekend Discussions
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Regular weekend meetups for open talks, student sessions, and discussing neighbourhood ideas together.
                </p>
              </div>
              <div className="pt-4 mt-3 border-t border-stone-100 text-[10px] font-mono font-bold uppercase tracking-wider text-teal-700">
                Meetups &amp; Talks
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200/60 flex items-center justify-center text-[#4338CA] group-hover:bg-[#4338CA] group-hover:text-white transition-colors duration-300">
                  <Anchor className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-lg text-[#003B5C]">
                  Home for Our Programmes
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  A shared local hub connecting Educare learning sessions, women&apos;s groups, and our community initiatives.
                </p>
              </div>
              <div className="pt-4 mt-3 border-t border-stone-100 text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-700">
                Programme Anchor
              </div>
            </div>

          </div>

          {/* CTA Row bridging to dedicated page */}
          <div className="text-center pt-2">
            <button
              onClick={() => {
                setCurrentView("community-space");
                window.location.hash = "#community-space";
              }}
              className="group inline-flex items-center gap-2.5 bg-primary hover:bg-primary-light text-white font-display font-bold text-xs sm:text-sm tracking-wider px-7 py-3.5 rounded-2xl transition-all shadow-md active:scale-95 uppercase cursor-pointer"
            >
              <span>Explore Community Space</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <p className="text-stone-400 text-xs mt-3 font-sans">
              See what happens at the space, what facilities it holds, and how you can take part.
            </p>
          </div>

        </div>
      </section>

      <section
        id="programs"
        className="py-24 border-y border-stone-900/60 relative overflow-hidden z-20 text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${underwaterBackdrop})` }}
      >
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-[#021B2A]/90 mix-blend-multiply z-0 pointer-events-none" />
        {/* Ambient underwater floating lights */}
        <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-accent-cyan/5 blur-3xl pointer-events-none z-0" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-primary-light/10 blur-3xl pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">

          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="inline-block text-accent-cyan font-mono text-xs font-bold uppercase tracking-wider">
              Operational Focus
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Strategic Focus Areas
            </h2>
            <div className="w-16 h-1 bg-accent-cyan mx-auto rounded-full" />
            <p className="text-stone-300 text-sm">
              Select any operational domain below to dive into our core initiatives and strategic focus areas.
            </p>
          </div>

          {/* Interactive Split Showcase */}
          {/* Responsive Layout container */}
          <div>
            {/* 1. Desktop View (Split Showcase Dashboard - hidden on mobile/tablet) */}
            <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch max-w-7xl mx-auto">
              {/* Left Column: Selector list */}
              <div className="col-span-4 flex flex-col gap-4 justify-center">
                {areas.map((area, idx) => (
                  <button
                    key={area.id}
                    onClick={() => setActiveCardIndex(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer group ${activeCardIndex === idx
                      ? "bg-white/10 border-accent-cyan/40 shadow-lg shadow-accent-cyan/5 text-white"
                      : "bg-white/5 border-white/5 text-stone-300 hover:bg-white/10 hover:border-white/10"
                    }`}
                  >
                    <div className={`p-3 rounded-xl transition-colors duration-300 ${activeCardIndex === idx ? "bg-accent-cyan text-[#00263C]" : "bg-white/5 text-stone-400 group-hover:text-white"}`}>
                      <area.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-sm sm:text-base truncate mr-2">{area.title}</span>
                        <span className={`font-mono text-[10px] font-bold tracking-wider ${activeCardIndex === idx ? "text-accent-cyan" : "text-stone-500"}`}>
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="text-[10px] text-stone-400 truncate mt-0.5">{area.tagline}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Right Column: Detailed Showcase Card */}
              <div className="col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCardIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                    className="bg-[#0c2333]/95 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden grid grid-cols-12 h-full min-h-[420px] shadow-2xl shadow-accent-cyan/5 text-white text-left"
                  >
                    {/* Showcase Details */}
                    <div className="p-8 col-span-7 flex flex-col justify-between space-y-6 relative z-10">
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <span className="font-mono text-[10px] font-extrabold tracking-widest text-accent-cyan uppercase">
                            {areas[activeCardIndex].tagline}
                          </span>
                          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
                            {areas[activeCardIndex].title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
                          {areas[activeCardIndex].description}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-white/5 border-l-4 border-accent-cyan space-y-1">
                        <span className="font-mono font-bold text-[9px] uppercase text-accent-cyan tracking-wider block">
                          Key Focus & Status:
                        </span>
                        <p className="text-xs font-semibold text-stone-200">
                          {areas[activeCardIndex].accomplishments}
                        </p>
                      </div>

                      <div>
                        <a
                          href={`#${areas[activeCardIndex].id}`}
                          onClick={(e) => { e.preventDefault(); setCurrentView(areas[activeCardIndex].id as any); }}
                          className="inline-flex items-center gap-2 text-xs font-bold text-accent-cyan hover:text-white transition-colors group uppercase tracking-wider font-display"
                        >
                          Explore Full Initiative
                          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </a>
                      </div>
                    </div>

                    {/* Showcase Image */}
                    <div className="bg-stone-955 col-span-5 relative h-full overflow-hidden">
                      <img
                        src={areas[activeCardIndex].image}
                        alt={areas[activeCardIndex].title}
                        className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#0c2333] via-[#0c2333]/20 to-transparent pointer-events-none" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* 2. Mobile & Tablet View (Horizontal Scroll Snap Stack - always open, image above details) */}
            <div className="lg:hidden flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 px-6 scrollbar-none">
              {areas.map((area, idx) => (
                <div
                  key={area.id}
                  className="w-[82vw] max-w-[320px] shrink-0 snap-center bg-[#0c2333]/95 border border-white/10 rounded-3xl overflow-hidden text-white flex flex-col shadow-2xl shadow-accent-cyan/5 text-left"
                >
                  {/* Image placed above the program details */}
                  <div className="h-44 w-full relative overflow-hidden shrink-0">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c2333]/90 to-transparent pointer-events-none" />
                    <span className="absolute top-4 right-4 font-mono text-xs font-bold text-accent-cyan bg-[#00263C]/80 px-2 py-1 rounded-md">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Program details */}
                  <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <area.icon className="w-4 h-4 text-accent-cyan shrink-0" />
                        <span className="font-mono text-[9px] font-extrabold tracking-widest text-accent-cyan uppercase truncate">
                          {area.tagline}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-white leading-tight">
                        {area.title}
                      </h3>
                      <p className="text-xs text-stone-300 leading-relaxed font-sans line-clamp-4">
                        {area.description}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-white/5 border-l-4 border-accent-cyan space-y-0.5">
                      <span className="font-mono font-bold text-[8px] uppercase text-accent-cyan tracking-wider block">
                        Focus & Status:
                      </span>
                      <p className="text-[11px] font-medium text-stone-200 leading-tight">
                        {area.accomplishments}
                      </p>
                    </div>

                    <div className="pt-1">
                      <a
                        href={`#${area.id}`}
                        onClick={(e) => { e.preventDefault(); setCurrentView(area.id as any); }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-cyan hover:text-white transition-colors uppercase tracking-wider font-display"
                      >
                        Explore Full Initiative
                        <ChevronRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SDG Alignment Grid */}
      <section id="sdg" className="py-24 bg-[#F8FAFC] border-y border-stone-200/60 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] font-mono text-[11px] font-bold uppercase tracking-wider">
              Global Standards Integration
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#003B5C] tracking-tight">
              Strategic Alignment with UN SDGs
            </h2>
            <div className="w-16 h-1 bg-[#155E75] mx-auto rounded-full" />
            <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              We align our local projects with United Nations Sustainable Development Goals (SDGs) to coordinate regional impact.
            </p>
          </div>

          {/* SDG Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-[#0A97D9] text-white flex items-center justify-center rounded-xl font-display font-bold text-lg">
                  14
                </div>
                <h4 className="font-display font-bold text-sm text-[#003B5C]">Life Below Water</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Supporting marine ecology, restoring coastal biodiversity, and preventing shoreline plastics dump.
                </p>
              </div>
              <div className="pt-4 text-[10px] text-[#0A97D9] font-mono font-bold uppercase border-t border-stone-100 mt-4">
                Active Anchor
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-[#FF3A21] text-white flex items-center justify-center rounded-xl font-display font-bold text-lg">
                  5
                </div>
                <h4 className="font-display font-bold text-sm text-[#003B5C]">Gender Equality</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Fostering women SHG banking, credit resources, and vocational trade groups.
                </p>
              </div>
              <div className="pt-4 text-[10px] text-[#FF3A21] font-mono font-bold uppercase border-t border-stone-100 mt-4">
                Active Anchor
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-[#4C9F38] text-white flex items-center justify-center rounded-xl font-display font-bold text-lg">
                  4
                </div>
                <h4 className="font-display font-bold text-sm text-[#003B5C]">Quality Education</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Evening classrooms, digital study packs, and student mentorship libraries.
                </p>
              </div>
              <div className="pt-4 text-[10px] text-[#4C9F38] font-mono font-bold uppercase border-t border-stone-100 mt-4">
                Active Anchor
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-[#3F7E44] text-white flex items-center justify-center rounded-xl font-display font-bold text-lg">
                  13
                </div>
                <h4 className="font-display font-bold text-sm text-[#003B5C]">Climate Action</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Local mangrove nurseries, storm-surge buffers, and sea erosion defenses.
                </p>
              </div>
              <div className="pt-4 text-[10px] text-[#3F7E44] font-mono font-bold uppercase border-t border-stone-100 mt-4">
                Active Anchor
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-[#A21942] text-white flex items-center justify-center rounded-xl font-display font-bold text-lg">
                  8
                </div>
                <h4 className="font-display font-bold text-sm text-[#003B5C]">Decent Work</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">
                  Aquaculture systems, modern dry fish equipment, and market link integrations.
                </p>
              </div>
              <div className="pt-4 text-[10px] text-[#A21942] font-mono font-bold uppercase border-t border-stone-100 mt-4">
                Active Anchor
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6.5. Compact Active Campaigns Spotlight */}
      <HomeCampaignsTeaser setCurrentView={setCurrentView} />

      {/* 7. Field Diaries (Blog Section) */}
      <section id="blog-preview" className="py-24 bg-stone-100/50 border-t border-stone-200/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">

          <div className="max-w-2xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] font-mono text-[10px] font-bold uppercase tracking-wider">
              Field Notes
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
              Stories &amp; Diaries from the Ground
            </h2>
            <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
            <p className="text-stone-600 text-sm">
              Read personal narratives and field reports from researchers, volunteers, and fellows working along the shores of Kerala.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto justify-center text-left">
            {activeFieldNotes.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-3xl overflow-hidden border border-stone-200/60 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group h-full"
                >
                  {/* Cover Image */}
                  <div className="relative h-48 overflow-hidden bg-stone-100 shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 bg-primary/80 backdrop-blur-sm text-white font-mono text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                      {post.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow space-y-4">
                    {/* Metadata */}
                    <div className="flex items-center gap-4 text-stone-400 text-[10px] font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-primary leading-snug group-hover:text-secondary transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-stone-600 text-xs leading-relaxed font-sans line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="pt-2">
                      <a
                        href={"#blog/" + post.slug}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:text-secondary transition-colors uppercase tracking-wider cursor-pointer"
                      >
                        Read Story
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
          </div>

        </div>
      </section>

      {/* 7.8. Events Section (Upcoming Events & Campaigns) */}
      <section id="events" className="py-24 bg-gradient-to-b from-[#0A2637] to-[#021B2A] border-t border-stone-900/60 relative overflow-hidden z-20 text-white">
        <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-accent-cyan/5 blur-3xl pointer-events-none z-0" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-primary-light/5 blur-3xl pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="inline-block text-accent-cyan font-mono text-xs font-bold uppercase tracking-wider">
              Get Involved
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Upcoming Events &amp; Campaigns
            </h2>
            <div className="w-16 h-1 bg-accent-cyan mx-auto rounded-full" />
            <p className="text-stone-300 text-sm">
              Participate in our field drives, workshops, and interactive sessions along the shores of Kerala.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto justify-center text-left">
            {activeEvents.map((event) => (
              <div
                key={event.id}
                className="bg-[#0c2333]/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-lg hover:border-accent-cyan/30 hover:shadow-2xl hover:shadow-accent-cyan/5 transition-all duration-300 flex flex-col h-full group"
              >
                {/* Event Card Header (Image optional, default fallback icon banner) */}
                <div className="relative h-44 overflow-hidden bg-stone-950 shrink-0">
                  {event.image ? (
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    // Aesthetic vector backdrop as fallback
                    <div className="w-full h-full bg-gradient-to-br from-[#05324E] to-[#0A2637] flex items-center justify-center relative">
                      <Calendar className="w-12 h-12 text-accent-cyan/30 absolute" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.1),transparent_70%)]" />
                    </div>
                  )}
                  {/* Floating Date Badge */}
                  <span className="absolute top-4 left-4 bg-accent-cyan text-primary-dark font-mono text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
                    {event.date ? event.date.split(",")[0] : "TBD"}
                  </span>
                </div>

                {/* Event Details */}
                <div className="p-6 flex flex-col flex-grow space-y-4">
                  {/* Meta */}
                  <div className="flex flex-col gap-2 text-stone-300 text-[10px] font-mono">
                    {event.time && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-accent-cyan" />
                        {event.time}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-accent-cyan" />
                      {event.location}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white leading-snug group-hover:text-accent-cyan transition-colors line-clamp-2">
                    {event.title}
                  </h3>

                  <p className="text-stone-300 text-xs leading-relaxed font-sans line-clamp-3 flex-grow">
                    {event.description}
                  </p>

                  <div className="pt-2">
                    <a
                      href={event.link || "#"}
                      target={event.link && event.link.startsWith("http") ? "_blank" : "_self"}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-accent-cyan hover:text-white transition-colors uppercase tracking-wider font-display"
                    >
                      Learn More / RSVP
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      </div>

    </div>
  );
}

interface BlogPostPageProps {
  slug: string;
}

function BlogPostPage({ slug }: BlogPostPageProps) {
  const post = activePosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 text-stone-800 p-8">
        <h2 className="font-display font-bold text-2xl text-primary mb-4">Post Not Found</h2>
        <a
          href="#"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-display font-semibold text-xs tracking-wider px-5 py-2.5 rounded-xl transition-all shadow-md uppercase cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </a>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 pb-24">
      {/* 1. Immersive Hero Banner */}
      <section className="relative h-[60vh] sm:h-[70vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6 pt-16">
          <span className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <BookOpen className="w-3.5 h-3.5 text-secondary" />
            {post.category}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight max-w-3xl mx-auto">
            {post.title}
          </h1>
          <div className="h-1 bg-secondary mx-auto rounded-full w-20" />

          {/* Metadata */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-stone-300 text-xs sm:text-sm font-sans font-medium">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-secondary" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-secondary" />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-secondary" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Content Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 text-left">
        {/* Back Link */}
        <div className="mb-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-stone-500 hover:text-primary transition-colors text-xs font-bold uppercase tracking-wider group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </a>
        </div>

        {/* Article Body */}
        <article className="prose prose-stone max-w-none space-y-8">
          {post.content.map((paragraph, index) => {
            // Apply drop cap to the first paragraph
            if (index === 0) {
              return (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-stone-700 text-base sm:text-lg leading-relaxed font-sans first-letter:float-left first-letter:text-5xl sm:first-letter:text-6xl first-letter:font-display first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:mt-1"
                >
                  {paragraph}
                </motion.p>
              );
            }
            return (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="text-stone-700 text-base sm:text-lg leading-relaxed font-sans"
              >
                {paragraph}
              </motion.p>
            );
          })}
        </article>
      </section>
    </div>
  );
}

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

function Navbar({ currentView, setCurrentView }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProgDropdownOpen, setIsProgDropdownOpen] = useState(false);
  const [isMobileProgOpen, setIsMobileProgOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 40;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-[background-color,border-color,box-shadow] duration-300 ${isScrolled
      ? "bg-white/95 border-b border-stone-200/80 shadow-sm"
      : "bg-transparent border-b border-transparent shadow-none"
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView("home");
              window.location.hash = "";
            }}
            className="flex items-center group py-1"
          >
            <img
              src={isScrolled ? logo : logoWhite}
              alt="Two-Thirds Community Foundation"
              className="h-11 sm:h-12 w-auto object-contain transition-all duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation Links */}
          <div className={`hidden md:flex items-center gap-6 lg:gap-7 font-sans font-medium text-sm transition-colors duration-300 ${isScrolled ? "text-[#003B5C]" : "text-white"}`}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView("home");
                window.location.hash = "";
              }}
              className={`hover:text-secondary transition-colors font-bold ${currentView === "home" ? (isScrolled ? "text-secondary border-b-2 border-secondary" : "text-[#FFB076] border-b-2 border-[#FFB076]") : ""}`}
            >
              Home
            </a>

            <a
              href="#about-us"
              onClick={() => setCurrentView("about-us")}
              className={`hover:text-secondary transition-colors font-bold ${currentView === "about-us" ? (isScrolled ? "text-secondary border-b-2 border-secondary" : "text-[#FFB076] border-b-2 border-[#FFB076]") : ""}`}
            >
              About Us
            </a>

            <a
              href="#community-space"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView("community-space");
                window.location.hash = "#community-space";
              }}
              className={`hover:text-secondary transition-colors font-bold ${currentView === "community-space" ? (isScrolled ? "text-secondary border-b-2 border-secondary" : "text-[#FFB076] border-b-2 border-[#FFB076]") : ""}`}
            >
              Community Space
            </a>

            {/* Programmes Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsProgDropdownOpen(true)}
              onMouseLeave={() => setIsProgDropdownOpen(false)}
            >
              <button
                className={`hover:text-secondary transition-colors font-bold flex items-center gap-1.5 pb-2 pt-2 cursor-pointer ${["educare", "women-empowerment", "environment", "health"].includes(currentView) ? (isScrolled ? "text-secondary border-b-2 border-secondary" : "text-[#FFB076] border-b-2 border-[#FFB076]") : ""}`}
              >
                Programmes
                <svg className="w-3.5 h-3.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ transform: isProgDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {isProgDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-1 w-56 bg-white border border-stone-200/80 rounded-2xl shadow-xl py-3 z-50 text-left"
                  >
                    <a
                      href="#educare"
                      onClick={(e) => { e.preventDefault(); setCurrentView("educare"); setIsProgDropdownOpen(false); }}
                      className={`block px-5 py-2.5 hover:bg-stone-50 hover:text-secondary transition-colors font-semibold ${currentView === "educare" ? "text-secondary font-bold" : "text-stone-700"}`}
                    >
                      Educare
                    </a>
                    <a
                      href="#women-empowerment"
                      onClick={(e) => { e.preventDefault(); setCurrentView("women-empowerment"); setIsProgDropdownOpen(false); }}
                      className={`block px-5 py-2.5 hover:bg-stone-50 hover:text-secondary transition-colors font-semibold ${currentView === "women-empowerment" ? "text-secondary font-bold" : "text-stone-700"}`}
                    >
                      Woman Empowerment
                    </a>
                    <a
                      href="#environment"
                      onClick={(e) => { e.preventDefault(); setCurrentView("environment"); setIsProgDropdownOpen(false); }}
                      className={`block px-5 py-2.5 hover:bg-stone-50 hover:text-secondary transition-colors font-semibold ${currentView === "environment" ? "text-secondary font-bold" : "text-stone-700"}`}
                    >
                      Environment
                    </a>
                    <a
                      href="#health"
                      onClick={(e) => { e.preventDefault(); setCurrentView("health"); setIsProgDropdownOpen(false); }}
                      className={`block px-5 py-2.5 hover:bg-stone-50 hover:text-secondary transition-colors font-semibold ${currentView === "health" ? "text-secondary font-bold" : "text-stone-700"}`}
                    >
                      Health
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#team"
              onClick={() => setCurrentView("team")}
              className={`hover:text-secondary transition-colors font-bold ${currentView === "team" ? (isScrolled ? "text-secondary border-b-2 border-secondary" : "text-[#FFB076] border-b-2 border-[#FFB076]") : ""}`}
            >
              Our Team
            </a>

            <a
              href="#campaigns"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView("campaigns");
                window.location.hash = "#campaigns";
              }}
              className={`hover:text-secondary transition-colors font-bold ${currentView === "campaigns" ? (isScrolled ? "text-secondary border-b-2 border-secondary" : "text-[#FFB076] border-b-2 border-[#FFB076]") : ""}`}
            >
              Campaigns
            </a>

            <a
              href="#get-involved"
              onClick={() => setCurrentView("get-involved")}
              className="bg-primary hover:bg-primary-light text-white font-display font-semibold text-xs tracking-wider px-5 py-2.5 rounded-xl transition-all shadow-md active:scale-95 uppercase"
            >
              Get Involved
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`transition-colors duration-300 ${isScrolled ? "text-primary" : "text-white"} hover:text-secondary focus:outline-none`}
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-b border-stone-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-3 flex flex-col text-[#003B5C] font-semibold text-sm">
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); setCurrentView("home"); setIsMobileMenuOpen(false); window.location.hash = ""; }}
                className={`py-2 border-b border-stone-100 hover:text-secondary ${currentView === "home" ? "font-bold text-secondary" : ""}`}
              >
                Home
              </a>

              <a
                href="#about-us"
                onClick={() => { setCurrentView("about-us"); setIsMobileMenuOpen(false); }}
                className={`py-2 border-b border-stone-100 hover:text-secondary ${currentView === "about-us" ? "font-bold text-secondary" : ""}`}
              >
                About Us
              </a>

              <a
                href="#community-space"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView("community-space");
                  setIsMobileMenuOpen(false);
                  window.location.hash = "#community-space";
                }}
                className={`py-2 border-b border-stone-100 hover:text-secondary ${currentView === "community-space" ? "font-bold text-secondary" : ""}`}
              >
                Community Space
              </a>

              {/* Collapsible Programmes for Mobile */}
              <div className="flex flex-col border-b border-stone-100 py-2">
                <button
                  onClick={() => setIsMobileProgOpen(!isMobileProgOpen)}
                  className="hover:text-secondary flex justify-between items-center text-left w-full font-semibold text-[#003B5C]"
                >
                  <span>Programmes</span>
                  <svg className={`w-4 h-4 transition-transform duration-200 ${isMobileProgOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {isMobileProgOpen && (
                  <div className="pl-4 pt-2 pb-1 space-y-2 flex flex-col text-stone-500 font-semibold text-xs">
                    <a
                      href="#educare"
                      onClick={() => { setCurrentView("educare"); setIsMobileMenuOpen(false); }}
                      className={`hover:text-secondary py-1 ${currentView === "educare" ? "text-secondary font-bold" : ""}`}
                    >
                      Educare
                    </a>
                    <a
                      href="#women-empowerment"
                      onClick={() => { setCurrentView("women-empowerment"); setIsMobileMenuOpen(false); }}
                      className={`hover:text-secondary py-1 ${currentView === "women-empowerment" ? "text-secondary font-bold" : ""}`}
                    >
                      Woman Empowerment
                    </a>
                    <a
                      href="#environment"
                      onClick={() => { setCurrentView("environment"); setIsMobileMenuOpen(false); }}
                      className={`hover:text-secondary py-1 ${currentView === "environment" ? "text-secondary font-bold" : ""}`}
                    >
                      Environment
                    </a>
                    <a
                      href="#health"
                      onClick={() => { setCurrentView("health"); setIsMobileMenuOpen(false); }}
                      className={`hover:text-secondary py-1 ${currentView === "health" ? "text-secondary font-bold" : ""}`}
                    >
                      Health
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#team"
                onClick={() => { setCurrentView("team"); setIsMobileMenuOpen(false); }}
                className={`py-2 border-b border-stone-100 hover:text-secondary ${currentView === "team" ? "font-bold text-secondary" : ""}`}
              >
                Our Team
              </a>

              <a
                href="#campaigns"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView("campaigns");
                  setIsMobileMenuOpen(false);
                  window.location.hash = "#campaigns";
                }}
                className={`py-2 border-b border-stone-100 hover:text-secondary ${currentView === "campaigns" ? "font-bold text-secondary" : ""}`}
              >
                Campaigns
              </a>

              <a
                href="#get-involved"
                onClick={() => { setCurrentView("get-involved"); setIsMobileMenuOpen(false); }}
                className="bg-primary text-white text-center py-3 rounded-xl hover:bg-primary-light transition-all shadow-md uppercase text-xs font-bold tracking-wider"
              >
                Get Involved
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen: BookOpen,
  Anchor: Anchor,
  Fish: Fish,
  Leaf: Leaf,
  LifeBuoy: LifeBuoy,
  Compass: Compass,
  Activity: Activity,
  Landmark: Landmark
};

const imageMap: Record<string, string> = {
  educareClassroom: educareClassroom,
  empowermentWomen: empowermentWomen,
  coastalLivelihoods: coastalLivelihoods,
  mangroveRestoration: mangroveRestoration,
  healthNutrition: healthNutrition,
  coastalEducation: coastalEducation,
  logo: logo,
  perumathuraVillage: perumathuraVillage
};

interface RawFocusArea {
  id: string;
  title: string;
  iconName: string;
  tagline: string;
  description: string;
  accomplishments: string;
  imageName: string;
}

const defaultProgramsData: RawFocusArea[] = [
  {
    id: "educare",
    title: "Education Initiative",
    iconName: "BookOpen",
    tagline: "Reimagining learning and growth for coastal children",
    description: "Setting up supplementary study centres, evening tutor groups, and digital libraries across remote coastal fishing villages. We combine academic tutoring with community engagement to transform learning spaces.",
    accomplishments: "Empowered 350+ students with academic tutoring, anti-drug awareness, and scholastic awards.",
    imageName: "educareClassroom"
  },
  {
    id: "women-empowerment",
    title: "Women’s Empowerment",
    iconName: "Anchor",
    tagline: "Skill training, SHGs, leadership, and financial literacy",
    description: "Mobilizing local micro-savings Self-Help Groups (SHGs) to run fish value-addition facilities, craft circles, and local co-operatives. Providing direct digital financial training.",
    accomplishments: "Empowered 120+ women in financial accounting and digital banking.",
    imageName: "empowermentWomen"
  },
  {
    id: "livelihoods",
    title: "Youth and Sustainable Livelihood",
    iconName: "Fish",
    tagline: "Youth skilling, aquaculture, value addition & modern market links",
    description: "Empowering coastal youth and fishing families to diversify income streams through entrepreneurship, modern aquaculture, seaweed cultivation, and direct market integration that eliminates predatory middlemen.",
    accomplishments: "Mentoring coastal youth across 3 cooperative fish-dryer micro-units and enterprise tracks.",
    imageName: "coastalLivelihoods"
  },
  {
    id: "environment",
    title: "Environment Projects",
    iconName: "Leaf",
    tagline: "Nature tools, GINTL curriculum, Coastal Walks, Sea Voices",
    description: "Helping coastal children engage deeply with local ecology through GINTL Climate Change Education, Sea Voices storytelling, and hands-on Coastal Walks.",
    accomplishments: "Successfully conducted international climate exchanges (GINTL) and Climate Week Sea Voices workshops.",
    imageName: "mangroveRestoration"
  },
  {
    id: "health",
    title: "Health & Nutrition",
    iconName: "LifeBuoy",
    tagline: "Supporting health access, nutrition, and sanitation",
    description: "Organizing mobile health clinics, distributing fresh iron-fortified multi-nutrient food packets list, and creating hygienic community sanitation layouts in remote coastal hamlets.",
    accomplishments: "Conducted 15+ remote check-up camps with expert pediatricians.",
    imageName: "healthNutrition"
  }
];

function resolveFocusArea(raw: RawFocusArea): FocusArea {
  return {
    id: raw.id,
    title: raw.title,
    icon: iconMap[raw.iconName] || Compass,
    tagline: raw.tagline,
    description: raw.description,
    accomplishments: raw.accomplishments,
    image: imageMap[raw.imageName] || raw.imageName || coastalApproachBg
  };
}

function LivelihoodsPage() {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 pb-24">
      {/* 1. Immersive Hero Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden bg-[#003B5C]">
        <img
          src={coastalLivelihoods}
          alt="Youth and Sustainable Livelihood"
          className="absolute inset-0 w-full h-full object-cover opacity-30 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-[#003B5C]/60 to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md"
          >
            <Fish className="w-3.5 h-3.5 text-secondary" />
            Youth & Livelihoods
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight uppercase"
          >
            YOUTH AND SUSTAINABLE LIVELIHOOD
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-secondary mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-stone-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans font-medium"
          >
            Empowering coastal youth and communities with vocational skills, seaweed aquaculture, safe marine cages, and micro-drying units.
          </motion.p>
        </div>
      </section>

      {/* 2. Core Narrative Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 items-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-7 space-y-6 text-left"
        >
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider block">
            Our Approach
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
            Building Local Economic Power & Youth Leadership
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-serif italic bg-white p-6 rounded-2xl border-l-4 border-primary shadow-sm">
            "For traditional fishing communities, the ocean is both a home and a harvest. Yet, credit exclusion and predatory middlemen have historically separated fishers from the true value of their labor. We co-create alternate livelihood models that build local economic power and open modern enterprise pathways for coastal youth."
          </p>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
            By equipping coastal youth with vocational skills, introducing advanced marine technologies, and building micro-cooperative business models, we empower local families to retain more catch value and build diverse income streams. Our programs are designed to fit the seasonal rhythms of the ocean while opening up new markets for sustainable aquaculture and youth-led enterprises.
          </p>
        </motion.div>

        {/* Stats Card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-5 bg-white p-8 rounded-3xl border border-stone-200/60 shadow-lg space-y-6 text-left"
        >
          <h3 className="font-display font-bold text-lg text-primary border-b border-stone-100 pb-3">
            Economic Milestones
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <span className="block font-display font-extrabold text-3xl text-secondary">
                <CountUp target={40} suffix="%" />
              </span>
              <span className="text-xs text-stone-500 font-sans font-medium">Income Increase</span>
            </div>
            <div>
              <span className="block font-display font-extrabold text-3xl text-[#155E75]">
                <CountUp target={3} />
              </span>
              <span className="text-xs text-stone-500 font-sans font-medium">Micro-Dryers Running</span>
            </div>
            <div>
              <span className="block font-display font-extrabold text-3xl text-[#155E75]">
                <CountUp target={75} suffix="+" />
              </span>
              <span className="text-xs text-stone-500 font-sans font-medium">Families Supported</span>
            </div>
            <div>
              <span className="block font-display font-extrabold text-3xl text-secondary">
                ₹35k+
              </span>
              <span className="text-xs text-stone-500 font-sans font-medium">Monthly Member Profit</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Action Programs */}
      <section className="py-20 bg-stone-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display font-bold text-3xl text-[#003B5C]">Active Initiatives</h2>
            <div className="w-12 h-1 bg-secondary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {/* Marine Cage Farming */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200/40 shadow-sm space-y-4">
              <div className="p-2.5 bg-sky-50 rounded-xl text-sky-700 w-fit">
                <Waves className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary">Safe Marine Cage Farming</h3>
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                Cultivating high-value finfish inside secure floating cages situated in bays and backwaters. Managed directly by family self-help groups, this adds a predictable income stream that complements daily sea journeys.
              </p>
            </div>

            {/* Seaweed Cultivation */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200/40 shadow-sm space-y-4">
              <div className="p-2.5 bg-teal-50 rounded-xl text-teal-700 w-fit">
                <Leaf className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary">Seaweed Farming</h3>
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                Providing women's groups with eco-friendly seaweed cultivation grids. This not only filters marine carbon and nitrogen, stabilizing the local shore ecosystem, but also supplies high-quality raw materials to pharmaceutical and food markets.
              </p>
            </div>

            {/* Micro-Dryers */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200/40 shadow-sm space-y-4">
              <div className="p-2.5 bg-amber-50 rounded-xl text-amber-700 w-fit">
                <Fish className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary">Dryer Cooperatives</h3>
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                Establishing solar-hybrid dry fish facilities owned and operated by women. Bypassing middleman auctions, they pack and label premium dry fish products, yielding 40% higher profit retention than selling raw catch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function HealthPage() {
  const projects = [
    {
      title: "Project One: Participatory Health Mapping",
      desc: "This project empowers coastal communities to become co-researchers, transforming their local knowledge into actionable data. Through collaborative mapping and analysis, residents visually diagnose environmental health triggers and create tools to predict public health vulnerabilities."
    },
    {
      title: "Project Two: The Safety Net Project",
      desc: "This initiative seeks to protect the lives of Perumathura’s fishing communities by providing life-saving first-aid training and safety kits for emergencies at sea, and establishing a dedicated support desk to help families access entitled government health coverage schemes."
    }
  ];

  const services = [
    { title: "Integrated Medical Services", desc: "Access to consulting doctors, a basic diagnostic lab, and a subsidized pharmacy right in the community." },
    { title: "Proactive Wellness", desc: "Organizing healthy living workshops, a community garden, and regular yoga classes for stress relief." },
    { title: "Creative Health Education", desc: "Hosting engaging wellness festivals and digital literacy drives to promote preventative care." }
  ];

  const milestones = [
    { title: "70+ Expert webinars", desc: "Organized over 70 public webinars in partnership with KIMS Health doctors to teach symptom recognition and prevention." },
    { title: "Counselling Centre", desc: "Inaugurated in 2018 by KIMS Health Chairman Dr. Sahadulla, providing continuous guidance and mental wellness support." },
    { title: "PHC Renovation", desc: "Donated air conditioners to the renovated laboratory at Perumathura Primary Health Center to improve diagnostics." },
    { title: "1,000+ Vaccines", desc: "Successfully administered over 1,000 free COVID-19 vaccinations and provided direct cash aid to 175 families." }
  ];

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 pb-24 font-sans selection:bg-primary-container selection:text-primary">
      
      {/* 1. Hero Section */}
      <section className="relative h-[45vh] sm:h-[55vh] flex items-center justify-center overflow-hidden bg-[#003B5C]">
        <img
          src={healthNutrition}
          alt="Community health event in Perumathura"
          className="absolute inset-0 w-full h-full object-cover opacity-25 filter brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-[#003B5C]/75 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <LifeBuoy className="w-3.5 h-3.5 text-secondary" />
            Healthcare Initiatives
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight uppercase">
            Health & Wellness
          </h1>
          <div className="h-1 bg-secondary mx-auto rounded-full w-20" />
          <p className="text-stone-200 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-sans font-medium">
            Building a healthier, stronger Perumathura through partnerships, preventative wellness, and local healthcare support.
          </p>
        </div>
      </section>

      {/* 2. Core Vision & KIMS Partnership */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8 relative z-10">
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold text-[#0A5F8F] uppercase tracking-widest block">01 / Collaboration</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary leading-tight">
            Building a Healthier Perumathura
          </h2>
          <div className="w-12 h-1 bg-[#0A5F8F] rounded-full" />
        </div>
        
        <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
          Our health initiatives focus on empowering the community with knowledge to make informed healthy life choices. We do this through two modes: providing accessible healthcare services and counselling, and through infrastructure development of local healthcare facilities. 
        </p>
        <p className="text-stone-600 text-base leading-relaxed">
          Through our cornerstone partnership with **KIMS Health**, we offer expert-led guidance, webinars, and mental health counselling, bringing high-quality professional support directly to Perumathura.
        </p>
      </section>

      {/* 3. The Community Health Centre Subpage Block */}
      <section className="py-20 bg-stone-100 border-y border-stone-200/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="inline-block text-secondary font-mono text-xs font-bold uppercase tracking-wider">
              Infrastructure Project
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary">
              The Community Health Centre
            </h2>
            <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
            <p className="text-stone-600 text-sm">
              We are building a dedicated health centre to provide continuous, comprehensive care for the coastal community. Moving beyond crisis response, the centre will transform wellness with a space designed for holistic care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {services.map((svc, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200/40 shadow-sm space-y-3">
                <h4 className="font-display font-bold text-sm text-[#003B5C]">{svc.title}</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">{svc.desc}</p>
              </div>
            ))}
          </div>

          {/* Launch Projects */}
          <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm text-left space-y-6">
            <h3 className="font-display font-bold text-lg text-primary border-b border-stone-100 pb-3">
              Upcoming Launch Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((proj, idx) => (
                <div key={idx} className="space-y-2">
                  <h4 className="font-display font-bold text-sm text-secondary">{proj.title}</h4>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans">{proj.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Flagship Program Impact */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest block">02 / Key Initiatives &amp; Impact</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary leading-tight">
            Arogyatheeram Flagship Programs
          </h2>
          <div className="w-12 h-1 bg-secondary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {milestones.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200/40 shadow-sm flex gap-4 items-start">
              <div className="w-8 h-8 rounded-lg bg-stone-50 flex items-center justify-center font-mono text-xs font-bold text-[#0A5F8F] shrink-0">
                0{idx + 1}
              </div>
              <div className="space-y-1.5">
                <h4 className="font-display font-bold text-sm text-[#003B5C]">{item.title}</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

interface CommunitySpacePageProps {
  setCurrentView?: (view: string) => void;
}

function CommunitySpacePage({ setCurrentView }: CommunitySpacePageProps) {
  const weeklyRhythm = [
    {
      time: "Weekdays & Weekends",
      title: "Open Library & Study Space",
      desc: "Open access to books, newspapers, and quiet study tables for students, youth preparing for exams, and anyone in the neighbourhood who wants to read.",
      tag: "Library",
      accent: "bg-sky-50 text-sky-700 border-sky-200"
    },
    {
      time: "Weekday Evenings",
      title: "Educare Learning Sessions",
      desc: "After-school homework help, reading practice, and small-group mentoring sessions led by teachers and local volunteers.",
      tag: "Evenings",
      accent: "bg-amber-50 text-amber-700 border-amber-200"
    },
    {
      time: "Saturdays",
      title: "Youth & Student Meetups",
      desc: "Practical workshops, career chats, reading groups, and local environmental activities for school and college youth.",
      tag: "Saturdays",
      accent: "bg-teal-50 text-teal-700 border-teal-200"
    },
    {
      time: "Sundays",
      title: "Weekend Community Discussions",
      desc: "Open discussions where neighbours, parents, women's groups, and elders sit together to talk about community needs and plan activities.",
      tag: "Sundays",
      accent: "bg-indigo-50 text-indigo-700 border-indigo-200"
    }
  ];

  const amenities = [
    {
      icon: BookOpen,
      title: "Community Library",
      desc: "Books in Malayalam and English, school textbooks, children's stories, and daily newspapers."
    },
    {
      icon: Landmark,
      title: "Quiet Study Tables",
      desc: "Simple desks and seating with good lighting for children who need a quiet place to study."
    },
    {
      icon: HeartHandshake,
      title: "Upliftment & Group Support",
      desc: "Workshops and coordination space for women's self-help groups, youth guidance, and family support programmes."
    },
    {
      icon: Users,
      title: "Discussion Area",
      desc: "Shared floor space and a whiteboard for weekend discussions, small workshops, and group meetings."
    },
    {
      icon: Sparkles,
      title: "Study Materials",
      desc: "Notebooks, stationery, and learning kits used during Educare and weekend youth sessions."
    },
    {
      icon: Anchor,
      title: "Programme Notice Board",
      desc: "Updates on health camps, women's group meetings, scholarships, and upcoming local events."
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 pb-24">
      {/* 1. Immersive Hero Banner */}
      <section className="relative h-[55vh] sm:h-[65vh] flex items-center justify-center overflow-hidden bg-[#003B5C]">
        <img
          src={coastalCommunityHero}
          alt="Two-Thirds Community Space"
          className="absolute inset-0 w-full h-full object-cover opacity-35 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-[#003B5C]/70 to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-secondary" />
            Community Space
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight uppercase"
          >
            THE COMMUNITY SPACE
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-secondary mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-stone-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans font-medium"
          >
            A shared space dedicated to education and community upliftment—serving as a study library, a venue for weekend discussions, and an anchor for all our local programmes.
          </motion.p>
        </div>
      </section>

      {/* 2. About the Space Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 items-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-7 space-y-6 text-left"
        >
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider block">
            About the Space
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C] leading-tight">
            Built for Education and Community Upliftment
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-serif italic bg-white p-6 rounded-2xl border-l-4 border-primary shadow-sm">
            &ldquo;Our Community Space is built with a clear purpose: giving children, youth, and families a steady local place to study, access books, hold weekend discussions, and take part in upliftment programmes.&rdquo;
          </p>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
            We are establishing this Community Space so all our education, skill-building, and community upliftment programmes operate from one shared base rather than scattered venues.
          </p>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
            During the week, students attend evening tuition and use the library to study. On weekends, youth, parents, and women&apos;s groups gather here for discussions, workshops, and coordinating our education, health, livelihood, and environment initiatives.
          </p>
        </motion.div>

        {/* Space Overview Card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-5 bg-white p-8 rounded-3xl border border-stone-200/60 shadow-lg space-y-6 text-left"
        >
          <h3 className="font-display font-bold text-lg text-primary border-b border-stone-100 pb-3">
            At a Glance
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-100">
              <span className="block font-display font-bold text-base text-[#003B5C]">
                Education Focus
              </span>
              <span className="text-xs text-stone-500 font-sans block mt-1">
                Evening classes, tutoring, and mentoring
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-100">
              <span className="block font-display font-bold text-base text-[#003B5C]">
                Library Access
              </span>
              <span className="text-xs text-stone-500 font-sans block mt-1">
                Books, textbooks, and study tables
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-100">
              <span className="block font-display font-bold text-base text-[#003B5C]">
                Weekend Talks
              </span>
              <span className="text-xs text-stone-500 font-sans block mt-1">
                Workshops and community discussions
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-100">
              <span className="block font-display font-bold text-base text-[#003B5C]">
                Upliftment Hub
              </span>
              <span className="text-xs text-stone-500 font-sans block mt-1">
                Shared anchor for all our initiatives
              </span>
            </div>
          </div>
          <div className="pt-4 border-t border-stone-100">
            <span className="text-[11px] font-mono text-stone-500 uppercase tracking-widest block font-bold mb-1">
              Core Aim
            </span>
            <p className="text-xs text-stone-600 leading-relaxed font-sans">
              Free access to learning resources, skill sessions, and community upliftment programmes for students, youth, and families.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 3. Four Core Pillars Showcase */}
      <section className="py-20 bg-stone-100/60 border-y border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
              How It Helps
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
              Four Roles of the Community Space
            </h2>
            <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
            <p className="text-stone-600 text-sm sm:text-base font-sans">
              Designed specifically for education, library study, weekend discussions, and community upliftment programmes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            {/* Anchor 1 */}
            <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#E8935A] flex items-center justify-center border border-amber-200/60">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#003B5C]">
                1. Education &amp; Upliftment Programmes
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed font-sans">
                The primary aim of the space is education and community upliftment—providing regular study support for children, guidance for youth, and skill or livelihood training that helps local families grow.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-stone-600 font-sans">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>After-school Educare tuition and exam preparation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Skill-building and literacy sessions for women and youth</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Free participation with no fees or barriers</span>
                </li>
              </ul>
            </div>

            {/* Anchor 2 */}
            <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#0369A1] flex items-center justify-center border border-sky-200/60">
                <Library className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#003B5C]">
                2. Community Library &amp; Study Room
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed font-sans">
                A quiet room where children and adults can read freely and study in peace. Many homes do not have dedicated study space, so the room provides tables, good lighting, and shared books.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-stone-600 font-sans">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Books in Malayalam &amp; English along with daily newspapers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Quiet study desks for homework and exam preparation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Easy book borrowing open to students and local residents</span>
                </li>
              </ul>
            </div>

            {/* Anchor 3 */}
            <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0D9488] flex items-center justify-center border border-teal-200/60">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#003B5C]">
                3. Weekend Discussions &amp; Meetups
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed font-sans">
                On weekends, the room turns into a shared meetup spot for open conversations, youth discussions, reading circles, and community gatherings where people exchange ideas and share concerns.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-stone-600 font-sans">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Regular weekend discussions on topics that matter locally</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Youth meetups, career chats, and skill-sharing workshops</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>A comfortable spot for women&apos;s groups and parents to meet</span>
                </li>
              </ul>
            </div>

            {/* Anchor 4 */}
            <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#4338CA] flex items-center justify-center border border-indigo-200/60">
                <Anchor className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#003B5C]">
                4. Anchor for Our Initiatives
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed font-sans">
                All of our local programmes connect through this space. Educare sessions, health awareness talks, women&apos;s group meetings, and environmental workshops can be coordinated here.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-stone-600 font-sans">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Shared base for Educare study support and student mentoring</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Meeting point for Women&apos;s Empowerment and livelihood groups</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Local coordination point for health camps and coastal activities</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Weekly Activities Matrix */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
            Weekly Activities
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
            How the Space Is Used
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
          <p className="text-stone-600 text-sm sm:text-base font-sans">
            Simple weekday and weekend routines that keep the space active for students, families, and local groups.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-left">
          {weeklyRhythm.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border ${item.accent}`}>
                    {item.tag}
                  </span>
                  <span className="text-xs font-mono text-stone-400 font-semibold">
                    {item.time}
                  </span>
                </div>
                <h4 className="font-display font-bold text-xl text-[#003B5C]">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Amenities & Facilities Grid */}
      <section className="py-20 bg-stone-100/60 border-y border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider">
              Facilities
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
              What You Will Find Inside
            </h2>
            <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
            <p className="text-stone-600 text-sm sm:text-base font-sans">
              Practical basics arranged so students, families, and community groups feel comfortable here.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {amenities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-xs hover:shadow-md transition-all flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#003B5C] flex items-center justify-center shrink-0 border border-teal-100">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-base text-[#003B5C]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-500 leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Community Code & Visiting Guidelines */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-3">
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider block">
            Shared Understanding
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#003B5C]">
            How We Keep the Space Welcoming
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-3 gap-6 text-left">
          <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-xs space-y-2">
            <h4 className="font-display font-bold text-sm text-[#003B5C]">1. Open to Everyone</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-sans">
              No entry fees or special permissions. Anyone in the community is welcome regardless of age or background.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-xs space-y-2">
            <h4 className="font-display font-bold text-sm text-[#003B5C]">2. Mutual Respect</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-sans">
              We keep the space quiet during study hours and listen politely during weekend discussions.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-xs space-y-2">
            <h4 className="font-display font-bold text-sm text-[#003B5C]">3. Cared For Together</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-sans">
              Every book is returned to the shelf and the room is kept clean by the people who use it.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#003B5C] to-[#0A2540] rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2DD4BF]">
              Join In or Support
            </span>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Contribute Books, Host a Discussion, or Volunteer
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed font-sans">
              Whether you would like to donate books, mentor students, lead a weekend talk, or simply stop by—our doors are open.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#get-involved"
                onClick={() => setCurrentView?.("get-involved")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2DD4BF] hover:bg-[#14B8A6] text-[#003B5C] font-display font-bold text-xs tracking-wider px-6 py-3 rounded-xl transition-all shadow-md active:scale-95 uppercase cursor-pointer"
              >
                <span>Get Involved With Us</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#about-us"
                onClick={() => setCurrentView?.("about-us")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-display font-bold text-xs tracking-wider px-6 py-3 rounded-xl transition-all border border-white/20 uppercase cursor-pointer"
              >
                <span>Read About Two-Thirds</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface DynamicProgramPageProps {
  area: FocusArea;
}

function DynamicProgramPage({ area }: DynamicProgramPageProps) {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 pb-24">
      {/* 1. Immersive Hero Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden bg-[#003B5C]">
        <img
          src={area.image}
          alt={area.title}
          className="absolute inset-0 w-full h-full object-cover opacity-30 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-[#003B5C]/60 to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 text-secondary font-mono text-xs font-bold uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md"
          >
            <area.icon className="w-3.5 h-3.5 text-secondary" />
            Strategic Initiative
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight leading-tight uppercase"
          >
            {area.title}
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-secondary mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-stone-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans font-medium"
          >
            {area.tagline}
          </motion.p>
        </div>
      </section>

      {/* 2. Core Narrative Section */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="mb-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-stone-500 hover:text-primary transition-colors text-xs font-bold uppercase tracking-wider group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </a>
        </div>

        <div className="space-y-8">
          <span className="text-secondary font-mono text-xs font-bold uppercase tracking-wider block">
            Programme Overview
          </span>
          <h2 className="font-display font-bold text-3xl text-primary leading-tight">
            Nurturing Grassroots Potential
          </h2>
          <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-serif italic bg-white p-6 rounded-2xl border-l-4 border-primary shadow-sm">
            {area.description}
          </p>
          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/15 space-y-3">
            <span className="font-mono text-xs font-bold text-secondary uppercase tracking-widest block">
              Recent Accomplishments
            </span>
            <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-sans font-medium">
              {area.accomplishments}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function App({ initialView = "home" }: { initialView?: string }) {
  const [currentView, setCurrentView] = useState<string>(initialView);
  const [selectedBlogPostSlug, setSelectedBlogPostSlug] = useState<string>("");

  const areas = defaultProgramsData.map(resolveFocusArea);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const path = window.location.pathname;
      const cleanPath = path.replace(/^\/|\/$/g, '');
      const defaultRoutes = ["educare", "environment", "get-involved", "team", "women-empowerment", "about-us", "livelihoods", "health", "community-space", "campaigns"];

      if (hash === "#educare" || path.includes("/educare")) {
        setCurrentView("educare");
      } else if (hash === "#environment" || path.includes("/environment")) {
        setCurrentView("environment");
      } else if (hash === "#community-space" || path.includes("/community-space")) {
        setCurrentView("community-space");
      } else if (hash === "#campaigns" || hash === "#crowdfunding" || path.includes("/campaigns") || path.includes("/fundraising")) {
        setCurrentView("campaigns");
      } else if (hash === "#get-involved" || path.includes("/get-involved") || hash === "#internships" || path.includes("/internships")) {
        setCurrentView("get-involved");
      } else if (hash === "#team" || path.includes("/team")) {
        setCurrentView("team");
      } else if (hash === "#women-empowerment" || path.includes("/women-empowerment")) {
        setCurrentView("women-empowerment");
      } else if (hash === "#livelihoods" || path.includes("/livelihoods")) {
        setCurrentView("livelihoods");
      } else if (hash === "#health" || path.includes("/health")) {
        setCurrentView("health");
      } else if (hash === "#about-us" || path.includes("/about-us")) {
        setCurrentView("about-us");
      } else if (hash.startsWith("#blog/") || path.includes("/blog/")) {
        const slug = hash.startsWith("#blog/") ? hash.substring(6) : path.split("/blog/")[1]?.split("/")[0] || "";
        if (slug) {
          setSelectedBlogPostSlug(slug);
          setCurrentView("blog");
        } else {
          setCurrentView("home");
        }
      } else if (cleanPath !== "" && !defaultRoutes.includes(cleanPath)) {
        if (areas.some((a) => a.id === cleanPath)) {
          setCurrentView(cleanPath);
        } else {
          setCurrentView("home");
        }
      } else if (hash !== "") {
        const customId = hash.slice(1);
        if (areas.some((a) => a.id === customId)) {
          setCurrentView(customId);
        } else {
          setCurrentView("home");
        }
      } else {
        setCurrentView("home");
      }
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (currentView === "home") {
      const hash = window.location.hash;
      if (hash && hash !== "#home" && !hash.startsWith("#blog/")) {
        const timer = setTimeout(() => {
          const element = document.getElementById(hash.slice(1));
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
        return () => clearTimeout(timer);
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [currentView]);

  return (
    <div className="min-h-screen bg-bg-coastal text-[#1A2D37] font-sans antialiased selection:bg-primary-container selection:text-primary">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />

      {currentView === "home" ? (
        <HomePage setCurrentView={setCurrentView} areas={areas} />
      ) : currentView === "about-us" ? (
        <AboutUsPage />
      ) : currentView === "community-space" ? (
        <CommunitySpacePage setCurrentView={setCurrentView} />
      ) : currentView === "campaigns" ? (
        <CampaignsPage setCurrentView={setCurrentView} />
      ) : currentView === "educare" ? (
        <EducarePage />
      ) : currentView === "environment" ? (
        <EnvironmentPage />
      ) : currentView === "get-involved" ? (
        <GetInvolvedPage />
      ) : currentView === "team" ? (
        <TeamPage />
      ) : currentView === "women-empowerment" ? (
        <WomenEmpowermentPage />
      ) : currentView === "livelihoods" ? (
        <LivelihoodsPage />
      ) : currentView === "health" ? (
        <HealthPage />
      ) : currentView === "blog" ? (
        <BlogPostPage slug={selectedBlogPostSlug} />
      ) : (() => {
        const customArea = areas.find((a) => a.id === currentView);
        if (customArea) {
          return <DynamicProgramPage area={customArea} />;
        }
        return <HomePage setCurrentView={setCurrentView} areas={areas} />;
      })()}

      {/* 10. Footer */}
      <footer className="relative z-10 bg-stone-900 text-stone-300 pt-16 pb-8 border-t-8 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-12 pb-12 border-b border-white/5 text-left">

          {/* Logo & description */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center">
              <img
                src={logoWhite}
                alt="Two-Thirds Community Foundation"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Registered Section 8 nonprofit dedicated to empowering coastal fishing hamlets and traditional communities across Kerala, India through education, sustainable livelihoods, and climate resilience.
            </p>
            <div className="space-y-1 font-mono text-[10px] text-stone-500">
              <p>CIN Identification Code: U88900KL2026NPL100608</p>
              <p>Registered under Section 8(1) of the Companies Act, 2013</p>
            </div>
          </div>

          {/* Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-semibold text-stone-200 text-sm">Focus Anchors</h4>
            <div className="grid gap-2 text-xs">
              <a href="#about-us" onClick={() => setCurrentView("about-us")} className="text-stone-400 hover:text-secondary transition-colors">About Us</a>
              <a href="#community-space" onClick={() => setCurrentView("community-space")} className="text-stone-400 hover:text-secondary transition-colors">Community Space</a>
              <a href="#campaigns" onClick={(e) => { e.preventDefault(); setCurrentView("campaigns"); window.location.hash = "#campaigns"; }} className="text-stone-400 hover:text-secondary transition-colors">Campaigns</a>
              <a href="#get-involved" onClick={() => setCurrentView("get-involved")} className="text-stone-400 hover:text-secondary transition-colors">Get Involved</a>
              <a href="#programs" onClick={() => { setCurrentView("home"); window.location.hash = "#programs"; }} className="text-stone-400 hover:text-secondary transition-colors">Strategic Focus Areas</a>
              <a href="#team" onClick={() => setCurrentView("team")} className="text-stone-400 hover:text-secondary transition-colors">Meet the Team</a>
            </div>
          </div>

          {/* Social Icons & Certification */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-semibold text-stone-200 text-sm">Regulatory Compliance</h4>
            <div className="text-xs text-stone-400 space-y-2">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
                <span>Fully compliant with Section 135 & 80G tax exemptions.</span>
              </p>
              <p className="text-[10px] font-mono text-stone-500 leading-normal">
                Donations are audit-logged and eligible for Corporate Social Responsibility credit allocations under Indian tax guidelines.
              </p>
            </div>

            {/* Custom Brand SVG Icons (lucide does not contain brands) */}
            <div className="flex items-center gap-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors text-white" aria-label="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors text-white" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors text-white" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-stone-500 font-mono">
          <p>© {new Date().getFullYear()} Two-Thirds Community Foundation. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-secondary" />
            <span>Under section 80G credits, Income Tax Department, India</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
