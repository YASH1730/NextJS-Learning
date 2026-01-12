import React from "react";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SSR',
  description: 'Welcome to our homepage',
};
async function Page() {
  const res = await fetch("https://api.agify.io?name=Yashwant", {
    cache: "no-store",
  });
  const data = await res.json();
  console.log('PAGE RENDERED SSR')
  return (
    <div>
        <title>SSR</title>
      {data && (
                <ul className="flex justify-content-center align-center gap-5 text-xl">

          <li>{data?.count}</li>
          <li>{data?.name}</li>
          <li>{data?.age}</li>
        </ul>
      )}
    </div>
  );
}

export default Page;
