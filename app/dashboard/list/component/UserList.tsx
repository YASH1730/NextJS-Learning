"use client";
import deleteUser from "@/actions/deleteUser";
import React from "react";

function UserList({ users }: { users: Array<T> }) {

  async function handleDelete(email: string) {
    try {
      if (!email) return alert("Email missing is request.");

      const response = await deleteUser(email);

      if (!response.success) return alert("Error while deleting user.");

      return alert("User deleted successfully.");
    } catch (error) {
      console.log(error);
    }
  }
  
  return (
    <div>
      <h1>User List</h1>
      <ul>
        {users.map((user: any) => (
          <li className="flex gap-2 mt-2" key={user._id}>
            {" "}
            <p> {user.name} </p>{" "}
            <button
              onClick={() => handleDelete(user.email)}
              className="p-1 px-2 text-white rounded-xl bg-red-500"
            >
              Delete
            </button>{" "}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
