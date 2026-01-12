import { NextRequest, NextResponse } from "next/server";
import getUserFromCookie from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";

export async function GET(
  req: NextRequest,
  context: { params: { email: string } }
) {
  const { email } = context.params;

  const verify = await getUserFromCookie();
  if (!verify) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const user = await User.findOne({ email });

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user });
}
