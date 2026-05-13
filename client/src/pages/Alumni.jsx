import Navbar from "../components/Navbar";

import { useEffect, useState } from "react";

import { collection, getDocs } from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

import { Link } from "react-router-dom";

function Alumni() {

  const [alumniData, setAlumniData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {

    const fetchAlumni = async () => {

      try {

        const querySnapshot = await getDocs(
          collection(db, "users")
        );

        const alumniList = [];

        querySnapshot.forEach((doc) => {

          alumniList.push({
            id: doc.id,
            ...doc.data()
          });

        });

        setAlumniData(alumniList);

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

    fetchAlumni();

  }, []);

  // Search Filter
  const filteredAlumni = alumniData.filter((alumni) => {

    return (

      alumni.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||

      alumni.branch?.toLowerCase().includes(searchTerm.toLowerCase()) ||

      alumni.passingYear?.toLowerCase().includes(searchTerm.toLowerCase())

    );
  });

  return (

    <div className="bg-slate-950 min-h-screen text-white overflow-hidden">

      <Navbar />

      {/* Background Glow */}
      <div className="absolute top-20 right-0 w-[350px] h-[350px] bg-yellow-500 blur-[140px] opacity-20"></div>

      <div className="pt-32 px-6 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-12">

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Alumni Directory
          </h1>

          <p className="text-slate-400 text-lg">
            Connect with alumni from different branches and batches.
          </p>

        </div>

        {/* Search Bar */}
        <div className="mb-12">

          <input
            type="text"
            placeholder="Search by name, branch, or passing year..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400 transition shadow-xl"
          />

        </div>

        {/* Loading */}
        {loading ? (

          <div className="flex justify-center items-center h-40">

            <h1 className="text-2xl font-semibold text-yellow-400">
              Loading Alumni...
            </h1>

          </div>

        ) : (

          <>

            {/* No Alumni */}
            {filteredAlumni.length === 0 ? (

              <div className="flex justify-center items-center h-40">

                <h1 className="text-2xl text-slate-400">
                  No Alumni Found
                </h1>

              </div>

            ) : (

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                {filteredAlumni.map((alumni) => (

                  <Link
                    to={`/alumni/${alumni.id}`}
                    key={alumni.id}
                  >

                    <div
                      className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-6 hover:border-yellow-400 hover:scale-[1.02] transition duration-300 cursor-pointer h-full shadow-xl"
                    >

                      {/* Profile */}
                      <div className="flex items-center gap-4 mb-6">

                        <img
                          src={alumni.photo}
                          alt="profile"
                          className="w-20 h-20 rounded-full object-cover border-4 border-yellow-400"
                        />

                        <div>

                          <h2 className="text-2xl font-bold">
                            {alumni.name}
                          </h2>

                          <p className="text-slate-400">
                            {alumni.branch}
                          </p>

                        </div>

                      </div>

                      {/* Info */}
                      <div className="space-y-4">

                        <div className="flex justify-between">

                          <span className="text-slate-400">
                            Passing Year
                          </span>

                          <span className="font-medium">
                            {alumni.passingYear}
                          </span>

                        </div>

                        <div className="flex justify-between">

                          <span className="text-slate-400">
                            Experience
                          </span>

                          <span className="font-medium">
                            {alumni.experience}
                          </span>

                        </div>

                        <div className="flex justify-between">

                          <span className="text-slate-400">
                            Package
                          </span>

                          <span className="text-yellow-400 font-bold">
                            {alumni.package}
                          </span>

                        </div>

                      </div>

                    </div>

                  </Link>

                ))}

              </div>

            )}

          </>

        )}

      </div>

    </div>
  );
}

export default Alumni;