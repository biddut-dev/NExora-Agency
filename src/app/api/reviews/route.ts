import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Review from "@/models/Review";

const FALLBACK_REVIEWS = [
  { clientName: "Sarah K.", rating: 5, review: "NEXORA built our e‑commerce site flawlessly. Sales increased by 40%!", companyName: "Elite Styles Ltd.", clientImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
  { clientName: "David R.", rating: 4, review: "The SEO campaign boosted our blog traffic massively. Highly recommended.", companyName: "TechScale Corp", clientImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
  { clientName: "Ayesha M.", rating: 5, review: "Digital marketing strategy was creative and effective. Great team!", companyName: "Shine Cosmetics", clientImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
  { clientName: "James L.", rating: 5, review: "Cybersecurity solutions gave us peace of mind. Professional service.", companyName: "Apex FinTech", clientImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" }
];

export async function GET() {
  try {
    await connectDB();
    const dbReviews = await Review.find().sort({ createdAt: -1 });

    if (!dbReviews || dbReviews.length === 0) {
      return NextResponse.json(FALLBACK_REVIEWS);
    }

    return NextResponse.json(dbReviews);
  } catch (error) {
    console.error("Error fetching reviews API:", error);
    return NextResponse.json(FALLBACK_REVIEWS);
  }
}

export async function POST(req: Request) {
  try {
    const { name, stars, comment, companyName } = await req.json();

    if (!name || !stars || !comment) {
      return NextResponse.json(
        { success: false, error: "Please fill in all fields (Name, Stars, Comment)." },
        { status: 400 }
      );
    }

    const ratingVal = Number(stars);
    if (isNaN(ratingVal) || ratingVal < 1 || ratingVal > 5) {
      return NextResponse.json(
        { success: false, error: "Rating must be a number between 1 and 5." },
        { status: 400 }
      );
    }

    await connectDB();

    const newReview = new Review({
      clientName: name,
      rating: ratingVal,
      review: comment,
      companyName: companyName || "Partner",
      clientImage: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*100000)}?w=150` // random avatar placeholder
    });

    await newReview.save();

    return NextResponse.json(
      { success: true, message: "Review submitted successfully!", review: newReview },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving review API:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit review. Server error." },
      { status: 500 }
    );
  }
}
