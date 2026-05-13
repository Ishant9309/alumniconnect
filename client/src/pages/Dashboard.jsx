import Navbar from "../components/Navbar";

import { useContext, useEffect, useState } from "react";

import { AuthContext } from "../context/AuthContext";

import { getUserData } from "../services/userService";

import { Link } from "react-router-dom";

function Dashboard() {

  const { user } = useContext(AuthContext);

  const [userData, setUserData] = useState(null);

  useEffect(() => {

    const fetchUserData = async () => {

      if (user?.uid) {

        const data = await getUserData(user.uid);

        setUserData(data);
      }
    };

    fetchUserData();

  }, [user]);

  return (

    <div className="bg-slate-950 min-h-screen text-white overflow-hidden relative">

      <Navbar />

      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-[350px] h-[350px] bg-yellow-500 blur-[140px] opacity-20"></div>

      <div className="pt-32 px-6 max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-14">

          {/* Welcome Section */}
          <div>

            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">

              Welcome back,
              {" "}

              <span className="text-yellow-400">
                {userData?.name}
              </span>

            </h1>

            <p className="text-slate-400 text-xl mb-6">

              {userData?.branch} • {userData?.passingYear}

            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">

              <Link
                to="/edit-profile"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-2xl font-bold transition duration-300 shadow-lg"
              >
                Edit Profile
              </Link>

              <Link
                to="/alumni"
                className="inline-block bg-slate-900 border border-yellow-500/20 hover:border-yellow-400 px-6 py-3 rounded-2xl font-bold transition duration-300 shadow-lg"
              >
                Explore Alumni
              </Link>

            </div>

          </div>

          {/* Profile Card */}
          <div className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-6 flex items-center gap-5 shadow-2xl w-full max-w-md">

            <img
              src={userData?.photo}
              alt="profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-yellow-400"
            />

            <div>

              <h2 className="text-3xl font-bold mb-1">
                {userData?.name}
              </h2>

              <p className="text-slate-400 mb-2">
                {userData?.experience}
              </p>

              <p className="text-yellow-400 font-semibold text-lg">
                {userData?.package}
              </p>

            </div>

          </div>

        </div>

        {/* Dashboard Features */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Alumni Network */}
          <div className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition duration-300 shadow-xl">

            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              Alumni Network
            </h2>

            <p className="text-slate-400 leading-relaxed mb-6">
              Connect with alumni from different industries and batches across the world.
            </p>

            <Link
              to="/alumni"
              className="text-yellow-400 font-semibold hover:text-yellow-300"
            >
              View Alumni →
            </Link>

          </div>

          {/* Opportunities */}
          <div className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition duration-300 shadow-xl">

            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              Opportunities
            </h2>

            <p className="text-slate-400 leading-relaxed mb-6">
              Explore internships, placements, mentorships, and career opportunities.
            </p>

            <Link
              to="/events"
              className="text-yellow-400 font-semibold hover:text-yellow-300"
            >
              Explore Opportunities →
            </Link>

          </div>

          {/* Events */}
          <div className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition duration-300 shadow-xl">

            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              Events
            </h2>

            <p className="text-slate-400 leading-relaxed mb-6">
              Participate in alumni meetups, technical webinars, and networking sessions.
            </p>

            <Link
              to="/events"
              className="text-yellow-400 font-semibold hover:text-yellow-300"
            >
              View Events →
            </Link>

          </div>

        </div>

        {/* EXTRA SECTION */}
        <div className="mt-16 bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-10 shadow-2xl">

          <h1 className="text-4xl font-bold text-yellow-400 mb-5">
            Stay Connected
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed max-w-4xl">

            AlumniConnect helps students and alumni stay connected through
            networking, mentorship, placement opportunities, technical events,
            and community engagement activities at Vishwabharti Polytechnic.

          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;