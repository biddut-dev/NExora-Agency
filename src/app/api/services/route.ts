import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";

const FALLBACK_SERVICES = [
  { title: "Web Development", description: "Custom responsive websites built using modern technologies like Next.js, React, and MongoDB.", price: 500, duration: "2-6 Weeks" },
  { title: "SEO Optimization", description: "Deep structural SEO overhauls, resolving DNS delays, setting up proper indexing, and keyword research.", price: 300, duration: "1-3 Months" },
  { title: "Digital Marketing", description: "Social media management, paid advertising acquisition pipelines, community building, and brand promotion.", price: 400, duration: "Monthly" },
  { title: "Cybersecurity Solutions", description: "Vulnerability scans, network security audits, penetration testing, and data encryption setups.", price: 700, duration: "1-4 Weeks" }
];

export async function GET() {
  try {
    await connectDB();
    const dbServices = await Service.find({ active: true });

    if (!dbServices || dbServices.length === 0) {
      return NextResponse.json(FALLBACK_SERVICES);
    }

    return NextResponse.json(dbServices);
  } catch (error) {
    console.error("Error fetching services API:", error);
    return NextResponse.json(FALLBACK_SERVICES);
  }
}
