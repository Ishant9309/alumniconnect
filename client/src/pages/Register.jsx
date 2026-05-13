import { useState } from "react";

import Navbar from "../components/Navbar";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth, db } from "../firebase/firebaseConfig";

import { doc, setDoc } from "firebase/firestore";

import uploadImageToCloudinary from "../services/cloudinary";

import toast from "react-hot-toast";

import { useNavigate, Link } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    branch: "",
    passingYear: "",
    package: "",
    experience: "",
    photo: null
  });

  const handleChange = (e) => {

    if (e.target.name === "photo") {

      setFormData({
        ...formData,
        photo: e.target.files[0]
      });

    } else {

      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });

    }
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      toast.loading("Creating account...");

      // Upload image to Cloudinary
      let imageUrl = "";

      if (formData.photo) {

        imageUrl = await uploadImageToCloudinary(
          formData.photo
        );
      }

      // Firebase Authentication
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );

      const user = userCredential.user;

      // Save User Data
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: formData.name,
        email: formData.email,
        branch: formData.branch,
        passingYear: formData.passingYear,
        package: formData.package,
        experience: formData.experience,
        photo: imageUrl,
        role: "user",
        createdAt: new Date()
      });

      toast.dismiss();

      toast.success("Account Created Successfully!");

      navigate("/");

    } catch (error) {

      toast.dismiss();

      toast.error(error.message);

      console.log(error);
    }
  };

  return (

    <div className="bg-slate-950 min-h-screen text-white overflow-hidden">

      <Navbar />

      {/* Background Glow */}
      <div className="absolute top-20 right-0 w-[350px] h-[350px] bg-yellow-500 blur-[140px] opacity-20"></div>

      <div className="flex items-center justify-center pt-36 px-6 pb-16">

        <div className="w-full max-w-xl bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 shadow-2xl">

          {/* Heading */}
          <div className="mb-8 text-center">

            <h1 className="text-5xl font-bold mb-3">
              Create Account
            </h1>

            <p className="text-slate-400 text-lg">
              Join the Vishwabharti alumni network.
            </p>

          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Full Name */}
            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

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
                placeholder="Create a password"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

            {/* Branch */}
            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Branch
              </label>

              <input
                type="text"
                name="branch"
                placeholder="Enter your branch"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

            {/* Passing Year */}
            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Passing Year
              </label>

              <input
                type="text"
                name="passingYear"
                placeholder="e.g. 2024"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

            {/* Package */}
            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Current Package
              </label>

              <input
                type="text"
                name="package"
                placeholder="e.g. 12 LPA"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

            {/* Experience */}
            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Experience
              </label>

              <input
                type="text"
                name="experience"
                placeholder="e.g. 2 Years"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

            {/* Photo Upload */}
            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Upload Photo
              </label>

              <input
                type="file"
                name="photo"
                accept="image/*"
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 text-slate-300 outline-none focus:border-yellow-400 transition"
              />

            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded-2xl font-bold transition duration-300 shadow-lg"
            >
              Create Account
            </button>

          </form>

          {/* Footer */}
          <div className="mt-8 text-center">

            <p className="text-slate-400">

              Already have an account?{" "}

              <Link
                to="/login"
                className="text-yellow-400 hover:text-yellow-300 font-semibold"
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;