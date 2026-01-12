import { Inter, Poppins, Playfair_Display } from "next/font/google";
import { cookies } from "next/headers";
import Image from "next/image";

export async function generateMetadata({ params }) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((item) => `${item.name}=${item.value}`)
    .join("; ");


  const { email } = await params;

  const res = await fetch(`http://localhost:3000/api/user/getUser/${email}`, {
    headers: {
      cookie: cookieHeader,
    },
  });
  const { user } = await res.json();

  return {
    title: `${user?.name} || Learning`,
    description: `User has the email  ${user?.email}`,
    alternates : {
      canonical : `http://localhost:3000/dashboard/user/${user?.email}`
    }
  };
}

const inter = Playfair_Display({
  display : 'swap',
  subsets : ['latin'],
})

async function page({ params }) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((item) => `${item.name}=${item.value}`)
    .join("; ");

  const { email } = await params;

  const res = await fetch(`http://localhost:3000/api/user/getUser/${email}`, {
    headers: {
      cookie: cookieHeader,
    },
  });
  const { user } = await res.json();
  return (
    <div className={`m-auto flex justify-center text-xl font-semibold mt-10 ${inter.className}`}>
      {user && (
        <ul className="flex flex-col gap-3">
          <li>{user.name}</li>
          <li>{user.email}</li>
          <li>{user.age}</li>
          <li>
            <Image
              width={200}
              height={200}
              src={user.profilePic}
              alt={user.name}
            ></Image>
          </li>
        </ul>
      )}
    </div>
  );
}

export default page;
