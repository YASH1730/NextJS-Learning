"use client";

import Image from "next/image";
import { useState } from "react";

export default function UploadFile() {
  const [file, setFile] = useState();
  const [image, setImage] = useState('');

  async function handleUpload() {
    try {
      const formData = new FormData();

      formData.append("file", file);

      const res = await fetch("http://localhost:3000/api/user/profile-pic", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.status !== 200) return alert("Upload Failed");

      setImage(data.avatarUrl)

      return alert("Upload Success");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form className="flex flex-col gap-4 w-100 m-auto mt-40">
      <h1 className="text-xl font-bold">User Login Form</h1>
      <input
        name="file"
        type="file"
        className="border p-2"
        onChange={(e) => setFile(e.target.files?.[0])}
      />

      <button
        onClick={handleUpload}
        type="button"
        className="bg-black text-white p-2"
      >
        Upload
      </button>

      <h1>Preview</h1>
      {image && <Image alt="preview" width={200} height={200} src={image}></Image>}
    </form>
  );
}
