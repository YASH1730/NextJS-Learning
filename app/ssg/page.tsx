import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SSG',
  description: 'Welcome to our homepage',
};

console.log('PAGE RENDERED SSG');

export default async function Page() {
  const res = await fetch("https://api.agify.io?name=Yashwant");
  const data = await res.json();

  return (
    <ul className="flex gap-5 text-xl">
      <li>{data.count}</li>
      <li>{data.name}</li>
      <li>{data.age}</li>
    </ul>
  );
}
