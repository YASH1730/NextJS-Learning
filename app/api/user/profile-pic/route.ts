import getUserFromCookie from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { s3 } from "@/lib/s3";
import User from "@/models/user";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

// variable
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const fileType = ["image/png", "image/jpg", "image/webp", "image/jpeg"];

// controller
export async function POST(req: Request) {
  try {
    // validate user
    const user = await getUserFromCookie();

    if (!user)
      return NextResponse.json({ status: 401, message: "Unauthorized" });

    // get the file from the req
    const formData = await req.formData();
    const file = (formData.get("file") as File) || null;

    if (!file)
      return NextResponse.json({
        status: 400,
        message: "Please upload the file.",
      });
    // validate the file type
    if (!fileType.includes(file.type))
      return NextResponse.json({
        status: 400,
        message: "Sorry, but his file type is not acceptable",
      });
    // validate the file size
    if (MAX_FILE_SIZE < file.size)
      return NextResponse.json({
        status: 400,
        message: "Sorry, please upload the file under 5mb",
      });

    // 🔄 Convert to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // 🧾 Generate S3 key
    const extension = file.name.split(".").pop();
    const key = `users/${user.userName}/avatar.${extension}`;

    // ☁️ Upload to S3
    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME!,
        Key: key,
        Body: buffer,
        ContentType: file.type,
        // ACL: "public-read", // OR use CloudFront
      })
    );

    // create the public key to access the image and save to the db
    const avatarUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.amazonaws.com/${key}`;

    await connectDB();

    // save to db
    await User.updateOne(
      { email: user.email },
      { $set: { profilePic: avatarUrl } }
    );

    // return response
    return NextResponse.json({
      success: true,
      status: 200,
      avatarUrl,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      status: 500,
      error,
      message: "Something went wrong while uploading the file.",
    });
  }
}
