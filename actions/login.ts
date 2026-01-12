"use server";

import User from "@/models/user";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export default async function login(formData: FormData) {
  try {
    const payload = {
      email: formData.get("email"),
      userName: formData.get("userName"),
    };
    if (!payload.email || !payload.userName)
      throw Error("Missing payload in login.");

    const check = await User.findOne({ email: payload.email });

    if (!check["_id"]) throw Error("User not found.");

    // create the jwt token
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1m",
    });
    // create the refresh token
    const refresh = jwt.sign(payload, process.env.REFRESH_SECRET, {
      expiresIn: "7d",
    });

    if (!token) throw Error("Error while creating token.");

    if (!refresh) throw Error("Error while creating refresh token.");

    // save the token in cookies

    const cookiesStore = await cookies();

    cookiesStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    // save the refresh token in db
    await User.updateOne(
      { email: payload.email },
      { $set: { refreshToken: refresh } }
    );

    cookiesStore.set("refresh", refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return { success: true };
  } catch (error) {
    console.log(error);
    throw Error("Something went wrong.");
  }
}
