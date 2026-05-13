import { useState } from "react";

import Navbar from "../components/Navbar";

import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebase/firebaseConfig";

import toast from "react-hot-toast";

import { useNavigate, Link } from "react-router-dom";

import { doc, getDoc } from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

function Login() {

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

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      toast.loading("Logging in...");

      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;

      // Fetch user role
      const userRef = doc(db, "users", user.uid);

      const userSnap = await getDoc(userRef);

      toast.dismiss();

      toast.success("Login Successful!");

      // Admin Redirect
      if (
        userSnap.exists() &&
        userSnap.data().role === "admin"
      ) {

        navigate("/admin-dashboard");

      } else {

        navigate("/");
      }

    } catch (error) {

      toast.dismiss();

      toast.error("Invalid Email or Password");

      console.log(error);
    }
  };

  return (

    <div className="bg-slate-950 min-h-screen text-white overflow-hidden">

      <Navbar />

      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-[300px] h-[300px] bg-yellow-500 blur-[120px] opacity-20"></div>

      <div className="flex items-center justify-center pt-36 px-6">

        <div className="w-full max-w-md bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 shadow-2xl">

          {/* Heading */}
          <div className="mb-8 text-center">

            <h1 className="text-5xl font-bold mb-3">
              Welcome Back
            </h1>

            <p className="text-slate-400 text-lg">
              Login to continue your alumni journey.
            </p>

          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Email */}
            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

            {/* Password */}
            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded-2xl font-bold transition duration-300 shadow-lg"
            >
              Login
            </button>

          </form>

          {/* Footer */}
          <div className="mt-8 text-center">

            <p className="text-slate-400">

              Don’t have an account?{" "}

              <Link
                to="/register"
                className="text-yellow-400 hover:text-yellow-300 font-semibold"
              >
                Register
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;