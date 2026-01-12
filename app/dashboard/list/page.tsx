
import { cookies } from "next/headers";
import UserList from "./component/UserList";

export const metadata ={
    title : 'User List',
    description : 'all user list'
  }

async function Page() {
  const cookieStore = await cookies();

  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");

  const res = await fetch("http://localhost:3000/api/user/list", {
    cache: "no-store",
    headers: {
      cookie: cookieHeader,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  const { users } = await res.json();

 

  return (
    <div>
    <UserList users={users} ></UserList>
    </div>
  );
}

export default Page;
