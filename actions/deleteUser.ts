"use server";

import getUserFromCookie from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";
import { revalidatePath } from "next/cache";

export default async function deleteUser(email: string) {
  // validate the user
  const verify = await getUserFromCookie();

  if (!verify) return { status: 401, message: "Unauthorized" };

  await connectDB();

  await User.deleteOne({ email });

  // 🔥 THIS is the key line
  revalidatePath("/dashboard/list");

  return { success: true };
}
