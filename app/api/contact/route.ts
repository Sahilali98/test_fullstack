import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, email, message } = await req.json();

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    return NextResponse.json({ success: true, data: newContact }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}
