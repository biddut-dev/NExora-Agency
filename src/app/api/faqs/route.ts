import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import FAQ from "@/models/FAQ";

const FALLBACK_FAQS = [
  { question: "How long does a website take?", answer: "A typical website takes between 2 to 6 weeks depending on the complexity of design and features required." },
  { question: "What are your pricing plans?", answer: "Our pricing starts at $300 for SEO optimization, $400/month for digital marketing, $500 for web development, and $700 for full-scale cybersecurity audits." },
  { question: "Do you provide support?", answer: "Yes! We provide dedicated 24/7 post-deployment support and regular maintenance packages." },
  { question: "How does your digital marketing service work?", answer: "We outline custom content calendars, manage social channels, perform SEO optimization, and set up paid advertising pipelines to maximize CPA conversions." },
  { question: "What cybersecurity solutions do you provide?", answer: "We perform full vulnerability scans, database penetration testing, end-to-end encryption setup, and security compliance audits." }
];

export async function GET() {
  try {
    await connectDB();
    const dbFaqs = await FAQ.find().sort({ order: 1 });

    if (!dbFaqs || dbFaqs.length === 0) {
      return NextResponse.json(FALLBACK_FAQS);
    }

    return NextResponse.json(dbFaqs);
  } catch (error) {
    console.error("Error fetching FAQs API:", error);
    return NextResponse.json(FALLBACK_FAQS);
  }
}
