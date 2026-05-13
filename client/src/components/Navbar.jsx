import { Link } from "react-router-dom";

import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {

    // Remove Admin Session
    localStorage.removeItem("isAdmin");

    // Firebase Logout
    await logout();

    // Redirect
    window.location.href = "/login";
  };

  return (

    <nav className="w-full fixed top-0 left-0 z-50 bg-slate-950/70 backdrop-blur-xl border-b border-yellow-500/20 shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-yellow-400 tracking-wide"
        >
          AlumniConnect
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-sm md:text-base font-medium">

          <Link
            to="/"
            className="text-slate-300 hover:text-yellow-400 transition duration-300"
          >
            Home
          </Link>

          <Link
  to="/about"
  className="text-slate-300 hover:text-yellow-400 transition duration-300"
>
  About
</Link>

          <Link
            to="/alumni"
            className="text-slate-300 hover:text-yellow-400 transition duration-300"
          >
            Alumni
          </Link>

          <Link
            to="/events"
            className="text-slate-300 hover:text-yellow-400 transition duration-300"
          >
            Events
          </Link>

          {!user ? (

            <>
              <Link
                to="/login"
                className="text-slate-300 hover:text-yellow-400 transition duration-300"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-5 py-2 rounded-xl font-bold shadow-md transition duration-300"
              >
                Join Now
              </Link>
            </>

          ) : (

            <>
              <Link
                to="/dashboard"
                className="text-slate-300 hover:text-yellow-400 transition duration-300"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-semibold shadow-md transition duration-300"
              >
                Logout
              </button>
            </>

          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;