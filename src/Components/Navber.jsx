import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import logoPng from "../assets/download.png";
import { AuthContext } from "../Context/AuthContext";
import { motion } from "framer-motion";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleSignOut = () => {
    signOutUser().catch((error) => console.log(error.message));
  };

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-white bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-2 rounded-lg !no-underline"
      : "hover:text-green-600 transition !no-underline";

  return (
    <motion.nav
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="navbar w-11/12 mx-auto mt-6 rounded-2xl bg-gradient-to-r from-green-100 via-emerald-100 to-teal-100 shadow-lg px-4"
    >
      {/* Left side */}
      <div className="flex items-center gap-3">
        {/* Mobile Dropdown */}
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost text-xl">
            ☰
          </label>
          <ul
            tabIndex={0}
            className="menu dropdown-content mt-3 p-3 shadow bg-base-100 rounded-box w-52 space-y-2"
          >
            <li><NavLink to="/" className={navLinkStyle}>Home</NavLink></li>
            <li><NavLink to="/pet_card" className={navLinkStyle}>Pets & Supplies</NavLink></li>
            <li><NavLink to="/about" className={navLinkStyle}>About</NavLink></li>
            <li><NavLink to="/blog" className={navLinkStyle}>Blog</NavLink></li>

            {user && (
              <>
                <li><NavLink to="/mybids" className={navLinkStyle}>My Bids</NavLink></li>
                <li><NavLink to="/listingProduct" className={navLinkStyle}>Listing</NavLink></li>
                <li><NavLink to="/listingDetails" className={navLinkStyle}>Details</NavLink></li>
                <li><NavLink to="/dashboard" className={navLinkStyle}>Dashboard</NavLink></li>
              </>
            )}

            <li className="pt-2 border-t">
              {user ? (
                <button
                  onClick={handleSignOut}
                  className="w-full px-3 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="block px-3 py-2 rounded-lg mb-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="block px-3 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold"
                  >
                    Register
                  </Link>
                </>
              )}
            </li>
          </ul>
        </div>

        {/* Logo */}
        <img src={logoPng} className="w-14" alt="Logo" />
        <NavLink to="/" className="text-2xl font-bold text-green-600 !no-underline">
          PawMart
        </NavLink>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex flex-grow items-center justify-between">
        <ul className="menu menu-horizontal gap-12 text-lg font-medium">
          <li><NavLink to="/" className={navLinkStyle}>Home</NavLink></li>
          <li><NavLink to="/pet_card" className={navLinkStyle}>Pets & Supplies</NavLink></li>
          <li><NavLink to="/about" className={navLinkStyle}>About</NavLink></li>
          <li><NavLink to="/blog" className={navLinkStyle}>Blog</NavLink></li>

          {user && (
            <>
              <li><NavLink to="/mybids" className={navLinkStyle}>My Bids</NavLink></li>
              <li><NavLink to="/listingProduct" className={navLinkStyle}>Listing</NavLink></li>
              <li><NavLink to="/listingDetails" className={navLinkStyle}>Details</NavLink></li>
              <li><NavLink to="/dashboard" className={navLinkStyle}>Dashboard</NavLink></li>
            </>
          )}
        </ul>

        {/* Right Side Buttons */}
        <div className="flex gap-2">
          {user ? (
            <button
              onClick={handleSignOut}
              className="px-5 py-2 rounded-xl font-semibold bg-gradient-to-r from-pink-500 to-blue-600 text-white"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2 rounded-full font-semibold bg-gradient-to-r from-green-500 to-emerald-600 text-white"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 rounded-full font-semibold bg-gradient-to-r from-purple-500 to-pink-600 text-white"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
