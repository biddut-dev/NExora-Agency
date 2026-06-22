import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Team from "@/models/Team";

const TEAM_ORDER_MAP: Record<string, number> = {
  "TM005": 1,
  "TM004": 2,
  "TM003": 3,
  "TM002": 4,
  "TM001": 5,
  "TM006": 6,
};

const FALLBACK_TEAM = [
  {
    memberId: "TM005",
    name: "Md. Ekthiar Alam Shiam",
    role: "CEO and Founder",
    phone: "8801778627380",
    email: "ekthiarshiam@gmail.com",
    facebook: "https://www.facebook.com/share/1A5yWmRQV8/",
    instagram: "https://www.instagram.com/engag_eelevate?igsh=OWY0a2E5MW5tbXZy",
    bio: "Founder & CEO of Nexora Agency. Leads business strategy, strategic planning, and overall technology vision with 8+ years of startup leadership experience.",
    certifications: ["Certified ScrumMaster (CSM)", "AWS Certified Cloud Practitioner", "Google Project Management Certificate"],
    projects: ["Nexora Core Platform", "Corporate Brand Portal", "E-Commerce Suite"],
    active: true
  },
  {
    memberId: "TM004",
    name: "Abu Fahad Biddut",
    role: "Junior Web Developer",
    phone: "8801837455382",
    email: "abufahadbiddut@gmail.com",
    facebook: "https://www.facebook.com/share/1AkKULqRdn/",
    instagram: "https://www.instagram.com/abufahadbiddut_dev?igsh=eHJobGJxZ2N2cWo1",
    bio: "Full-Stack Web Developer passionate about constructing modern, accessible, and fast web applications using JavaScript, Node.js, and MongoDB.",
    certifications: ["Meta Front-End Developer Certificate", "MERN Stack Specialist Certificate", "Responsive Web Design (FreeCodeCamp)"],
    projects: ["Nexora Chatbot Widget", "Reviews and Feedback API", "Client Intake Forms"],
    active: true
  },
  {
    memberId: "TM003",
    name: "MD Hasanuzzaman Shourov",
    role: "Marketing & Sales Expert",
    phone: "8801885595913",
    email: "shourovhassan145596@gmail.com",
    facebook: "https://www.facebook.com/share/1BJxXVpd4q/",
    instagram: "https://www.instagram.com/sh_shourov_hassan?igsh=MWM4YWZ0bGw4bmdzaw==",
    bio: "Senior Sales & Marketing Strategist specializing in corporate business growth, client relations, sales pipeline optimization, and lead generation campaigns.",
    certifications: ["HubSpot Inbound Sales Certificate", "Strategic B2B Selling Certificate", "Google Analytics Individual Qualification"],
    projects: ["Enterprise Partnership Launch", "CRM Setup & Integration", "B2B Sales Outreach Hack"],
    active: true
  },
  {
    memberId: "TM002",
    name: "Sabbir Ahmed",
    role: "Social Media Manager",
    phone: "8801913150979",
    email: "ahmed.sabbirjsr@gmail.com",
    facebook: "https://www.facebook.com/sabbir175.3",
    instagram: "https://www.instagram.com/ahmed.sabbir17/",
    bio: "Creative Social Media Manager specializing in brand building, visual aesthetics, audience engagement strategies, and viral growth hacking across major platforms.",
    certifications: ["Facebook Blueprint Certified Associate", "HubSpot Social Media Certification", "Google Ads Measurement Certification"],
    projects: ["Viral Launch Campaign 2025", "Visual Identity Refresh", "Growth Ads Funnel"],
    active: true
  },
  {
    memberId: "TM001",
    name: "Nazmus Sharif",
    role: "Social Media Manager",
    phone: "8801341179400",
    email: "nazmussharif043@gmail.com",
    facebook: "https://www.facebook.com/?ref=homescreenpwa",
    instagram: "https://www.instagram.com/",
    bio: "Dynamic Social Media Manager specializing in content curation, audience engagement analytics, and cross-channel community building.",
    certifications: ["HubSpot Social Media Strategy", "Google Digital Marketing Certificate", "Facebook Certified Creative Associate"],
    projects: ["Creative Visual Identity", "Content Calendar Automation", "Engagement Booster 2025"],
    active: true
  },
  {
    memberId: "TM006",
    name: "Tanzim Shahriar Nafi",
    role: "Social Media Manager",
    phone: "+8801312463937",
    email: "tanzimshahriar666@gmail.com",
    facebook: "https://www.facebook.com/share/1B4bK6d32V/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/iamnafuuu/?__pwa=1",
    linkedin: "https://www.linkedin.com/in/tanzim-sahariar/",
    bio: "Dynamic Social Media Manager specializing in brand building, visual design, organic engagement, and paid ad strategies across Facebook, Instagram, and LinkedIn.",
    certifications: ["HubSpot Social Media Certification", "Google Digital Marketing Certificate", "Meta Certified Digital Marketing Associate"],
    projects: ["Growth Boost 2025", "Visual Identity Makeover", "Paid Campaign Funnels"],
    active: true
  }
];

export async function GET() {
  try {
    await connectDB();
    const dbTeam = await Team.find({ active: true });

    if (!dbTeam || dbTeam.length === 0) {
      return NextResponse.json(FALLBACK_TEAM);
    }

    const enrichedTeam = dbTeam.map((member) => {
      const plain = member.toObject();
      const fb = FALLBACK_TEAM.find((f) => f.memberId === plain.memberId) || {
        bio: "Team member at Nexora Agency.",
        certifications: [],
        projects: [],
      };

      return {
        ...plain,
        bio: plain.bio || fb.bio,
        certifications: plain.certifications && plain.certifications.length > 0 ? plain.certifications : fb.certifications,
        projects: plain.projects && plain.projects.length > 0 ? plain.projects : fb.projects,
      };
    });

    const sortedEnrichedTeam = enrichedTeam.sort((a, b) => {
      const orderA = TEAM_ORDER_MAP[a.memberId] || 99;
      const orderB = TEAM_ORDER_MAP[b.memberId] || 99;
      return orderA - orderB;
    });

    return NextResponse.json(sortedEnrichedTeam);
  } catch (error) {
    console.error("Error fetching team API:", error);
    // Return local fallbacks in case of DB connection issues
    return NextResponse.json(FALLBACK_TEAM);
  }
}
