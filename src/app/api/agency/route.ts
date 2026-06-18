import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import AgencyInfo from "@/models/AgencyInfo";

const FALLBACK_AGENCY = {
  agencyId: "AG001",
  name: "Nexora Agency",
  phone: "+8801778627380",
  email: "official.nexora.agency@gmail.com",
  facebook: "https://www.facebook.com/share/18pD6XXvQk/",
  instagram: "https://www.instagram.com/nexora_agency_bd?igsh=MWRhM3oxbXluYnpzNw==",
  linkedin: "https://www.linkedin.com/",
  active: true
};

export async function GET() {
  try {
    await connectDB();
    const info = await AgencyInfo.findOne({ active: true });
    
    if (info) {
      return NextResponse.json(info);
    } else {
      return NextResponse.json(FALLBACK_AGENCY);
    }
  } catch (error) {
    console.error("Error fetching agency info API:", error);
    return NextResponse.json(FALLBACK_AGENCY);
  }
}
