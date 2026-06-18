import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function POST(req: Request) {
  try {
    const { name, email, phone, service, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields (Name, Email, Message)." },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    await connectDB();

    const newContact = new Contact({
      name,
      email,
      phone,
      service,
      message,
    });

    await newContact.save();

    return NextResponse.json(
      { success: true, message: "Your message has been sent successfully! We will contact you soon." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving contact message API:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit message. Server error." },
      { status: 500 }
    );
  }
}
