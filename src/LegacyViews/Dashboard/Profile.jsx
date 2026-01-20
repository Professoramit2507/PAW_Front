"use client";
import React, { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6 flex justify-center items-start">
      <div className="bg-white w-full max-w-3xl p-8 rounded-2xl shadow-2xl transform transition-all hover:scale-105">
        <h2 className="text-4xl font-extrabold mb-6 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600">
          My Profile
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Name</label>
            <input
              className="input input-bordered border-green-300 focus:border-green-500 focus:ring-1 focus:ring-green-400 rounded-lg px-4 py-2 transition"
              defaultValue={user?.displayName}
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Email</label>
            <input
              className="input input-bordered border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-400 rounded-lg px-4 py-2 transition bg-gray-50"
              defaultValue={user?.email}
              readOnly
            />
          </div>
        </div>

        <button className="w-full py-3 mt-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition transform">
          Update Profile
        </button>
      </div>
    </div>
  );
};

export default Profile;
