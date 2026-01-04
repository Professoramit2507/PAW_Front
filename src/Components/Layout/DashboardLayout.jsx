import React, { useContext } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

const DashboardLayout = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const role = user?.role || "user";

  const linkStyle = ({ isActive }) =>
    isActive
      ? "block px-4 py-2 !no-underline rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold shadow"
      : "block px-4 py-2 !no-underline rounded-lg hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 transition";

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-2xl p-6 flex flex-col">
        <Link to="/" className="mb-8">
          <h2 className="text-3xl !no-underline font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
            PawMart
          </h2>
        </Link>

        <nav className="flex-1 space-y-3 x">
          <NavLink to="/dashboard" end className={linkStyle}>
            Dashboard Home
          </NavLink>

          <NavLink to="/dashboard/profile" className={linkStyle}>
            Profile
          </NavLink>

          {/* USER MENU */}
          <NavLink to="mybids" className={linkStyle}>
            My Orders
          </NavLink>

          <NavLink to="listingDetails" className={linkStyle}>
            My Pets
          </NavLink>

          {/* ADMIN MENU */}
          {role === "admin" && (
            <>
              <NavLink to="/dashboard/manage-users" className={linkStyle}>
                Manage Users
              </NavLink>
              <NavLink to="/dashboard/manage-pets" className={linkStyle}>
                Manage Pets
              </NavLink>
              <NavLink to="/dashboard/all-orders" className={linkStyle}>
                All Orders
              </NavLink>
            </>
          )}
        </nav>

        {/* Sidebar Footer */}
        <div className="mt-auto pt-4 border-t border-gray-200">
          <span className="block mb-2 text-gray-600">Logged in as:</span>
          <span className="block font-semibold text-gray-800">{user?.displayName}</span>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        {/* Topbar */}
        <div className="flex justify-between items-center bg-gradient-to-r from-purple-400 to-blue-500 p-4 rounded-xl shadow-lg mb-6 text-white">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <div className="flex gap-4 items-center ">
            <span className="font-medium">{user?.displayName}</span>
            <button
              onClick={signOutUser}
              className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl font-semibold shadow hover:scale-105 transition transform"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Outlet */}
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
