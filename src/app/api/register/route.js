import { dbConnect } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    await dbConnect();

    // Check if user exists
    const exists = await User.findOne({ email });
    if (exists) return NextResponse.json({ message: "User exists" }, { status: 400 });

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashedPassword });

    return NextResponse.json({ message: "Registered Successfully" }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: "Internal Error" }, { status: 500 });
  }
}