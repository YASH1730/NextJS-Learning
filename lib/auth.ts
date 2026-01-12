import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export default async function getUserFromCookie() {
  const token = (await cookies()).get("token")?.value;
  const refreshToken = (await cookies()).get("refresh")?.value;

  if (!token) return false;

  try {
    // get the user info using token
    const user = jwt.verify(token, process.env.JWT_SECRET);

    if (!user) return false;

    return user;
  } catch (error) {
    if (error?.name === "TokenExpiredError" && refreshToken) {
      try {
        const userDetails = jwt.verify(
          refreshToken,
          process.env.REFRESH_SECRET
        );

        // now we got the user details from the refresh token we can make new token
        const newToken = jwt.sign(
          { email: userDetails.email, name: userDetails.name },
          process.env.JWT_SECRET,
          {
            expiresIn: "1m",
          }
        );

        // save the token in Cookies
        (await cookies()).set("token", newToken, {
          secure: process.env.NODE_ENV === "production",
          httpOnly: true,
          sameSite: "strict",
        });

        return userDetails;
      } catch (error) {
        console.log({ RefreshTokenError : error });
        return false;
      }
    }

    return false;
  }
}
