import React from "react";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ISG',
  description: 'Welcome to our homepage',
};
  console.log('PAGE RENDERED ISG')

async function Page() {
  const url = "https://api.agify.io?name=Yashwant";
  const res = await fetch(url, { next: { revalidate: 60 } });
  const data = await res.json();
  return (
    <div>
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
