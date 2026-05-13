import Navbar from "../components/Navbar";

import { useContext, useEffect, useState } from "react";

import { AuthContext } from "../context/AuthContext";

import { getUserData } from "../services/userService";

import { doc, updateDoc } from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

function EditProfile() {

  const { user } = useContext(AuthContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    branch: "",
    passingYear: "",
    package: "",
    experience: ""
  });

  useEffect(() => {

    const fetchUser = async () => {

      if (user?.uid) {

        const data = await getUserData(user.uid);

        if (data) {

          setFormData({
            name: data.name || "",
            branch: data.branch || "",
            passingYear: data.passingYear || "",
            package: data.package || "",
            experience: data.experience || ""
          });
        }
      }
    };

    fetchUser();

  }, [user]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      toast.loading("Updating profile...");

      await updateDoc(doc(db, "users", user.uid), {
        ...formData
      });

      toast.dismiss();

      toast.success("Profile updated successfully!");

      navigate("/dashboard");

    } catch (error) {

      toast.dismiss();

      toast.error(error.message);

      console.log(error);
    }
  };

  return (

    <div className="bg-slate-950 min-h-screen text-white">

      <Navbar />

      <div className="pt-32 px-6 flex justify-center">

        <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-8">

          <h1 className="text-4xl font-bold mb-2">
            Edit Profile
          </h1>

          <p className="text-slate-400 mb-8">
            Update your professional details.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Branch
              </label>

              <input
                type="text"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Passing Year
              </label>

              <input
                type="text"
                name="passingYear"
                value={formData.passingYear}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Current Package
              </label>

              <input
                type="text"
                name="package"
                value={formData.package}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Experience
              </label>

              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition"
            >
              Update Profile
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default EditProfile;