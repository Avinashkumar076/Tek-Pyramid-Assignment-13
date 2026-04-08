import { useEffect, useState } from "react";

type geo = {
  lat: string;
  lng: string;
};

type address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
};

type company = {
  name: string;
  catchPhrase: string;
  bs: string;
};

type ApiResponse = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: address;
  geo: geo;
  phone: string;
  website: string;
  company: company;
};

export default function ApiIntegration() {
  const [users, setUsers] = useState<ApiResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>("");

  async function allUsers() {
    setLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");

      if (res.status === 200) {
        const data = await res.json();
        setUsers(data);
        setLoading(false);
      } else {
        throw new Error("Not Found");
      }
    } catch (error) {
      setLoading(false);
      setError((error as Error).message);
    }
  }

  useEffect(() => {
    allUsers();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg font-semibold text-blue-500 animate-pulse">
          Loading please wait...
        </p>
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg font-semibold text-red-500">
          Failed to fetch data...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Users List
      </h3>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300"
          >
            <h4 className="text-xl font-semibold text-gray-800 mb-2">
              {user.name}
            </h4>

            <p className="text-sm text-gray-500 mb-1">@{user.username}</p>

            <p className="text-sm text-gray-600 mb-2">{user.email}</p>

            <div className="text-sm text-gray-500">
              <p>
                {user.address.city}, {user.address.street}
              </p>
            </div>

            <div className="mt-3">
              <span className="inline-block bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                {user.company.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
