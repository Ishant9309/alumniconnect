import { useState } from "react";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

function SuperAdminLogin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    // Secret Admin Credentials
    const adminEmail = "admin@gmail.com";

    const adminPassword = "admin123";

    if (
      formData.email === adminEmail &&
      formData.password === adminPassword
    ) {

      toast.success("Admin Login Successful!");

      localStorage.setItem("isAdmin", "true");

      navigate("/admin-dashboard");

    } else {

      toast.error("Invalid Admin Credentials");
    }
  };

  return (

    <div className="bg-slate-950 min-h-screen text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8">

        <h1 className="text-4xl font-bold mb-2">
          Super Admin Login
        </h1>

        <p className="text-slate-400 mb-8">
          Restricted administrator access.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="block mb-2 text-sm text-slate-300">
              Admin Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter admin email"
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          <div>

            <label className="block mb-2 text-sm text-slate-300">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition"
          >
            Login as Admin
          </button>

        </form>

      </div>

    </div>
  );
}

export default SuperAdminLogin;