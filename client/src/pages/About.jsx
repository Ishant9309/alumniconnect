import Navbar from "../components/Navbar";

const campus1 = "/images/campus1.jpg";
const campus2 = "/images/campus2.jpg";
const campus3 = "/images/campus3.jpg";

const principal = "/images/principal.jpg";

const mapImage = "/images/map.png";

function About() {

  return (

    <div className="bg-slate-950 text-white min-h-screen overflow-hidden">

      <Navbar />

      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-[350px] h-[350px] bg-yellow-500 blur-[140px] opacity-20"></div>

      <div className="pt-32 px-6 max-w-7xl mx-auto">

        {/* HERO SECTION */}
        <div className="text-center mb-24">

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">

            About
            {" "}

            <span className="text-yellow-400">
              Vishwabharti Polytechnic
            </span>

          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">

            AlumniConnect is the official alumni networking platform
            of Vishwabharti Polytechnic developed to strengthen
            alumni relationships, career opportunities, mentorship,
            and professional networking.

          </p>

        </div>

        {/* COLLEGE HISTORY */}
        <div className="grid md:grid-cols-2 gap-14 items-center mb-28">

          <div>

            <h2 className="text-5xl font-bold text-yellow-400 mb-8">
              College History
            </h2>

            <p className="text-slate-300 leading-relaxed text-lg mb-5">

              Established in 2008, Matoshri Pratishthan's
              Vishwabharti Polytechnic Institute has been committed
              to delivering quality technical education and practical
              industry-focused learning.

            </p>

            <p className="text-slate-400 leading-relaxed text-lg mb-5">

              The institute has consistently worked toward developing
              skilled engineers capable of contributing to modern
              industries and technological innovation.

            </p>

            <p className="text-slate-400 leading-relaxed text-lg">

              Through AlumniConnect, the institution aims to maintain
              strong relationships between alumni and students,
              creating a collaborative and supportive professional
              community.

            </p>

          </div>

          <div>

            <img
              src={campus1}
              alt="campus"
              className="rounded-3xl border border-yellow-500/20 shadow-2xl h-[500px] object-cover w-full"
            />

          </div>

        </div>

        {/* PRINCIPAL MESSAGE */}
        <div className="bg-slate-900/90 border border-yellow-500/20 rounded-3xl p-10 mb-28 shadow-2xl">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div className="flex justify-center">

              <img
                src={principal}
                alt="principal"
                className="w-[320px] h-[320px] rounded-3xl object-cover border-4 border-yellow-400 shadow-xl"
              />

            </div>

            <div>

              <h2 className="text-5xl font-bold text-yellow-400 mb-6">
                Principal's Message
              </h2>

              <p className="text-slate-300 text-lg leading-relaxed mb-5">

                "Education is not just about acquiring knowledge,
                but about building character, leadership, and
                innovation."

              </p>

              <p className="text-slate-400 text-lg leading-relaxed mb-5">

                At Vishwabharti Polytechnic, we strive to empower
                students with technical excellence and professional
                values that help them succeed in their careers.

              </p>

              <p className="text-slate-300 font-semibold text-xl">

                Dr. Shahaji Deshmukh

              </p>

              <p className="text-slate-500">
                Principal
              </p>

            </div>

          </div>

        </div>

        {/* MISSION VISION */}
        <div className="grid md:grid-cols-2 gap-8 mb-28">

          <div className="bg-slate-900/90 border border-yellow-500/20 rounded-3xl p-10 shadow-xl">

            <h2 className="text-4xl font-bold text-yellow-400 mb-6">
              Our Mission
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed">

              To provide quality technical education, practical
              skills, innovation, and professional ethics while
              building strong alumni and industry connections.

            </p>

          </div>

          <div className="bg-slate-900/90 border border-yellow-500/20 rounded-3xl p-10 shadow-xl">

            <h2 className="text-4xl font-bold text-yellow-400 mb-6">
              Our Vision
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed">

              To become a center of excellence in technical education
              by empowering students and alumni to contribute
              positively to society and industry.

            </p>

          </div>

        </div>

        {/* DEPARTMENTS */}
        <div className="mb-28">

          <div className="text-center mb-14">

            <h1 className="text-5xl font-bold mb-5">
              Departments
            </h1>

            <p className="text-slate-400 text-lg">
              Academic programs offered by the institute.
            </p>

          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">

            {[
              "Computer Engineering",
              "Information Technology",
              "Civil Engineering",
              "Electrical Engineering",
              "Mechanical Engineering"
            ].map((dept, index) => (

              <div
                key={index}
                className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-6 text-center hover:border-yellow-400 transition shadow-xl"
              >

                <h2 className="text-xl font-bold text-yellow-400">
                  {dept}
                </h2>

              </div>

            ))}

          </div>

        </div>

        {/* EVENTS */}
        <div className="mb-28">

          <div className="text-center mb-14">

            <h1 className="text-5xl font-bold mb-5">
              Events & Activities
            </h1>

            <p className="text-slate-400 text-lg">
              Various activities conducted throughout the academic year.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              "Technical Fest",
              "Alumni Meet",
              "Sports Competition",
              "Cultural Events"
            ].map((event, index) => (

              <div
                key={index}
                className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition shadow-xl"
              >

                <h2 className="text-2xl font-bold text-yellow-400 mb-4">
                  {event}
                </h2>

                <p className="text-slate-400 leading-relaxed">

                  Participate and engage with students, alumni,
                  and faculty through collaborative activities.

                </p>

              </div>

            ))}

          </div>

        </div>

        {/* GALLERY */}
        <div className="mb-28">

          <div className="text-center mb-14">

            <h1 className="text-5xl font-bold mb-5">
              Campus Gallery
            </h1>

            <p className="text-slate-400 text-lg">
              A glimpse of our beautiful campus.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <img
              src={campus1}
              alt="campus"
              className="rounded-3xl h-[320px] w-full object-cover hover:scale-105 transition duration-500"
            />

            <img
              src={campus2}
              alt="campus"
              className="rounded-3xl h-[320px] w-full object-cover hover:scale-105 transition duration-500"
            />

            <img
              src={campus3}
              alt="campus"
              className="rounded-3xl h-[320px] w-full object-cover hover:scale-105 transition duration-500"
            />

          </div>

        </div>

        {/* LOCATION */}
        <div className="mb-28">

          <div className="text-center mb-14">

            <h1 className="text-5xl font-bold mb-5">
              Location
            </h1>

            <p className="text-slate-400 text-lg">
              Find us on the map.
            </p>

          </div>

          <div className="bg-slate-900 border border-yellow-500/20 rounded-3xl overflow-hidden shadow-2xl">

            <img
              src={mapImage}
              alt="map"
              className="w-full h-[500px] object-cover"
            />

          </div>

        </div>

        {/* CONTACT */}
        <div className="bg-slate-900/90 border border-yellow-500/20 rounded-3xl p-10 mb-24 shadow-2xl">

          <div className="text-center mb-10">

            <h1 className="text-5xl font-bold text-yellow-400 mb-5">
              Contact Us
            </h1>

            <p className="text-slate-400 text-lg">
              Reach out to Vishwabharti Polytechnic.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-10">

            <div>

              <h2 className="text-2xl font-bold mb-4">
                College Address
              </h2>

              <p className="text-slate-400 leading-relaxed text-lg">

                Matoshri Pratishthan's Vishwabharti Polytechnic Institute,
                Off Latur-Nanded Highway,
                Vishnupuri, Khupsarwadi,
                Nanded - 431606

              </p>

            </div>

            <div>

              <h2 className="text-2xl font-bold mb-4">
                AlumniConnect
              </h2>

              <p className="text-slate-400 leading-relaxed text-lg">

                AlumniConnect helps students and alumni
                connect professionally, discover opportunities,
                and build a stronger alumni community.

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default About;