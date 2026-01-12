import login from "@/actions/login";

export default function Login() {
  return (
    <form action={login} className="flex flex-col gap-4 w-100 m-auto mt-40">
      <h1 className="text-xl font-bold">User Login Form</h1>
      <input
        name="userName"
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

      <button className="bg-black text-white p-2">Login</button>
    </form>
  );
}
