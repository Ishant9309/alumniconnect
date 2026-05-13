import Navbar from "../components/Navbar";

import { Link } from "react-router-dom";

import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

// Public Images
const campus1 = "/images/campus1.jpg";

const campus2 = "/images/campus2.jpg";

const campus3 = "/images/campus3.jpg";


function Home() {

  const { user } = useContext(AuthContext);

  // Logged In Homepage
  if (user) {

    return (

      <div className="bg-slate-950 min-h-screen text-white">

        <Navbar />

        <div className="pt-32 px-6 max-w-7xl mx-auto">

          {/* Welcome */}
          <div className="mb-12">

            <h1 className="text-6xl font-bold mb-4">
              Welcome Back 👋
            </h1>

            <p className="text-slate-400 text-xl">
              Stay connected with Vishwabharti Polytechnic alumni network.
            </p>

          </div>

          {/* Quick Access */}
          <div className="grid md:grid-cols-3 gap-6">

            <Link
              to="/alumni"
              className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition"
            >

              <h2 className="text-3xl font-bold mb-4 text-yellow-400">
                Alumni Directory
              </h2>

              <p className="text-slate-400">
                Explore and connect with alumni members.
              </p>

            </Link>

            <Link
              to="/events"
              className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition"
            >

              <h2 className="text-3xl font-bold mb-4 text-yellow-400">
                Events
              </h2>

              <p className="text-slate-400">
                Join alumni meetups and webinars.
              </p>

            </Link>

            <Link
              to="/dashboard"
              className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition"
            >

              <h2 className="text-3xl font-bold mb-4 text-yellow-400">
                Dashboard
              </h2>

              <p className="text-slate-400">
                View and manage your profile.
              </p>

            </Link>

          </div>

        </div>

      </div>
    );
  }

  // Public Landing Page
  return (

    <div className="bg-slate-950 text-white min-h-screen overflow-hidden">

      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-24">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-yellow-500 blur-[140px] opacity-20"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>

<div className="mb-8">

  <h2 className="text-4xl font-bold text-yellow-400 mb-2">
    Vishwabharti Polytechnic
  </h2>

  <p className="text-slate-400 text-xl">
    Alumni Association Platform
  </p>

</div>

            {/* Tagline */}
            <p className="text-yellow-400 font-semibold mb-4 tracking-[4px]">
              CONNECT • INSPIRE • GROW
            </p>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">

              Welcome To <br />

              <span className="text-yellow-400">
                AlumniConnect
              </span>

            </h1>

            {/* Description */}
            <p className="text-slate-300 text-lg mb-8 leading-relaxed max-w-2xl">

              Connect with alumni, discover career opportunities,
              attend events, and strengthen your professional network
              at Vishwabharti Polytechnic.

            </p>

            {/* Buttons */}
            <div className="flex gap-4 flex-wrap">

              <Link
                to="/register"
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-7 py-3 rounded-xl font-bold transition"
              >
                Join Alumni Network
              </Link>

              <Link
                to="/login"
                className="border border-yellow-500 hover:bg-yellow-500 hover:text-black px-7 py-3 rounded-xl font-semibold transition"
              >
                Login
              </Link>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">

            <img
              src={campus1}
              alt="campus"
              className="rounded-3xl shadow-2xl border border-yellow-500/30 h-[500px] w-full object-cover"
            />

          </div>

        </div>

      </section>

      {/* CAMPUS SECTION */}
      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <h1 className="text-5xl font-bold mb-5">
              Our Campus
            </h1>

            <p className="text-slate-400 text-lg">
              Building future engineers with innovation and excellence.
            </p>

          </div>

          {/* Gallery */}
          <div className="grid md:grid-cols-3 gap-8">

            <img
              src={campus1}
              alt="campus"
              className="rounded-3xl h-[300px] object-cover w-full hover:scale-105 transition duration-500"
            />

            <img
              src={campus2}
              alt="campus"
              className="rounded-3xl h-[300px] object-cover w-full hover:scale-105 transition duration-500"
            />

            <img
              src={campus3}
              alt="campus"
              className="rounded-3xl h-[300px] object-cover w-full hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      </section>

     {/* WHY JOIN SECTION */}
<section className="py-24 px-6">

  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-16">

      <h1 className="text-5xl font-bold mb-5">
        Why Join AlumniConnect?
      </h1>

      <p className="text-slate-400 text-lg">
        Strengthening alumni relationships and empowering students.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      <div className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition">

        <h2 className="text-2xl font-bold text-yellow-400 mb-4">
          Networking
        </h2>

        <p className="text-slate-400 leading-relaxed">
          Connect with alumni from different batches and industries.
        </p>

      </div>

      <div className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition">

        <h2 className="text-2xl font-bold text-yellow-400 mb-4">
          Career Growth
        </h2>

        <p className="text-slate-400 leading-relaxed">
          Discover internships, placements, and mentorship opportunities.
        </p>

      </div>

      <div className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition">

        <h2 className="text-2xl font-bold text-yellow-400 mb-4">
          Alumni Events
        </h2>

        <p className="text-slate-400 leading-relaxed">
          Participate in reunions, webinars, and technical events.
        </p>

      </div>

      <div className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition">

        <h2 className="text-2xl font-bold text-yellow-400 mb-4">
          Community
        </h2>

        <p className="text-slate-400 leading-relaxed">
          Build lifelong relationships with the Vishwabharti family.
        </p>

      </div>

    </div>

  </div>

</section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-8 px-6">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

          <div>

            <h2 className="text-2xl font-bold text-yellow-400">
              Vishwabharti Polytechnic
            </h2>

            <p className="text-slate-400 mt-2">
              Empowering students through alumni connections.
            </p>

          </div>

          <p className="text-slate-500">
            © 2026 AlumniConnect. All Rights Reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;