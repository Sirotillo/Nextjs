"use client";
import { memo, useEffect, useState } from "react";
import Image from "next/image";
interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  image: string;
  company?: {
    name: string;
  };
  address?: {
    city: string;
    country: string;
  };
}
const UsersView = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setUsers(data.users));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-10">Users</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative w-full h-48 flex items-center justify-center bg-gray-200 overflow-hidden rounded-t-xl">
              <Image
                src={user.image || "/placeholder.png"}
                alt={`${user.firstName} ${user.lastName}`}
                width={120}
                height={120}
                className="rounded-full object-cover border-4 border-white shadow-md"
              />
            </div>

            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-gray-500 text-sm">Age: {user.age}</p>
              <p className="text-gray-600 text-sm mt-1">{user.email}</p>
              <p className="text-gray-700 mt-2 font-medium">
                {user.company?.name}
              </p>
              <p className="text-xs text-gray-400">
                {user.address?.city}, {user.address?.country}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(UsersView);
