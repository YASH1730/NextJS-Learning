"use server";

import getUserFromCookie from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";

export default async function getUserByEmail(email: string) {
  try {
    // validate the user
    const verify = await getUserFromCookie();

    if (!verify)
      return {
        status: 401,
        message: "Unauthorized",
      };
    // connect the db
    await connectDB();
    // get the user details
    const details = await User.findOne({ email });

    console.log(details)

    if (!details) return { status: 404, message: "User not found." };

    return details;
  } catch (error) {
    console.log({ ErrorGetUser: error });
    return Error("Something went wrong.");
  }
}
