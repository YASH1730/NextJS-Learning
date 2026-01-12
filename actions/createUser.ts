"use server";

import getUserFromCookie from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";
import { redirect } from "next/navigation";

export async function createUser(formData: FormData) {
  // verify the token
  const verified  = await getUserFromCookie();
  
  console.log(verified)
  
  if(!verified){
    throw Error('Invalid Token');
  }

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const age = formData.get("age") as unknown as number;

  if (!name || !email || !age) {
    throw new Error("Missing fields");
  }

  await connectDB();

  await User.create({ name, email, age });

  redirect("/success");
}
