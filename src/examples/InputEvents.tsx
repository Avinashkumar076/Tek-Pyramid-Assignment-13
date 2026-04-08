import { useState } from "react";
import Userinfo from "./Userinfo";

export default function InputEvents() {
  type userdata = { name: string; email: string; age: number };
  const [userdata, setUserData] = useState<userdata>({
    name: "",
    email: "",
    age: 0,
  });
  const [allData, setAllData] = useState<userdata[]>([]);
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) : value,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAllData((prev) => [...prev, userdata]);
  }
  return (
    <>
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">User Form</h1>
        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            type="text"
            onChange={handleChange}
            name="name"
            placeholder="Enter your name"
            className="w-75 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email :
          </label>
          <input
            type="email"
            name="email"
            id=""
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-75 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Age :
          </label>
          <input
            type="text"
            name="age"
            id=""
            onChange={handleChange}
            placeholder="Enter your age"
            className="w-75 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div>
            <button className="w-75 mt-2 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200">
              Submit
            </button>
          </div>
        </form>
        {allData.length !== 0 && <Userinfo user={allData} />}
      </div>
    </>
  );
}
