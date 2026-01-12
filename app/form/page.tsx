import { createUser } from "@/actions/createUser";
import logout from "@/actions/logout";
import useError from "@/hooks/useError";

export default function Home() {
  useError("Error in Form ");
  return (
    <>
      <form
        action={createUser}
        className="flex flex-col gap-4 w-100 m-auto mt-40"
      >
        <h1 className="text-xl font-bold">User Form</h1>
        <input
          name="name"
          type="text"
          placeholder="Name"
          className="border p-2"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-2"
        />
        <input name="age" placeholder="Age" className="border p-2" />

        <button className="bg-black text-white p-2">Submit</button>
      </form>
      <button onClick={logout} className="bg-red-500 cursor-pointer text-white p-2">Logout</button>
    </>
  );
}
