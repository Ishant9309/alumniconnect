import Navbar from "../components/Navbar";

import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { doc, getDoc } from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

function AlumniProfile() {

  const { id } = useParams();

  const [alumni, setAlumni] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchAlumni = async () => {

      try {

        const docRef = doc(db, "users", id);

        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {

          setAlumni(docSnap.data());
        }

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

    fetchAlumni();

  }, [id]);

  if (loading) {

    return (

      <div className="bg-slate-950 text-white min-h-screen flex items-center justify-center">

        <h1 className="text-3xl font-bold">
          Loading Profile...
        </h1>

      </div>
    );
  }

  return (

    <div className="bg-slate-950 min-h-screen text-white">

      <Navbar />

      <div className="pt-32 px-6 max-w-5xl mx-auto">

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10">

            <img
              src={alumni?.photo}
              alt="profile"
              className="w-40 h-40 rounded-full object-cover border-4 border-blue-500"
            />

            <div>

              <h1 className="text-5xl font-bold mb-3">
                {alumni?.name}
              </h1>

              <p className="text-slate-400 text-xl mb-2">
                {alumni?.branch}
              </p>

              <p className="text-blue-400 text-lg font-medium">
                {alumni?.package}
              </p>

            </div>

          </div>

          {/* Details */}
          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-slate-800 rounded-2xl p-6">

              <h2 className="text-2xl font-semibold mb-4">
                Professional Details
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">

                  <span className="text-slate-400">
                    Experience
                  </span>

                  <span>
                    {alumni?.experience}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-slate-400">
                    Passing Year
                  </span>

                  <span>
                    {alumni?.passingYear}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-slate-400">
                    Email
                  </span>

                  <span>
                    {alumni?.email}
                  </span>

                </div>

              </div>

            </div>

            <div className="bg-slate-800 rounded-2xl p-6">

              <h2 className="text-2xl font-semibold mb-4">
                About
              </h2>

              <p className="text-slate-400 leading-relaxed">
                Passionate alumni member actively contributing to the professional community and helping students grow through mentorship and networking.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AlumniProfile;