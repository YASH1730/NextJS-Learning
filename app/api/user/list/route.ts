import getUserFromCookie from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {

  try {
    // protect the api
    const verified = await getUserFromCookie();

    console.log({ verified });

    if (!verified)
      return NextResponse.json({
        status: 401,
        message: "Unauthorized",
      });

    await connectDB();
    const users = await User.find({});

    return NextResponse.json({
      users,
      status: 200,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      status: 500,
      error,
    });
  }
}
