import Navbar from "../components/Navbar";

import { useEffect, useState } from "react";

import { collection, getDocs } from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

function Events() {

  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchEvents = async () => {

      try {

        const querySnapshot = await getDocs(
          collection(db, "events")
        );

        const eventList = [];

        querySnapshot.forEach((doc) => {

          eventList.push({
            id: doc.id,
            ...doc.data()
          });

        });

        setEvents(eventList);

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

    fetchEvents();

  }, []);

  return (

    <div className="bg-slate-950 min-h-screen text-white">

      <Navbar />

      <div className="pt-32 px-6 max-w-7xl mx-auto">

        <div className="mb-10">

          <h1 className="text-5xl font-bold mb-3">
            Upcoming Events
          </h1>

          <p className="text-slate-400 text-lg">
            Stay connected with alumni meetups and webinars.
          </p>

        </div>

        {loading ? (

          <div className="flex justify-center items-center h-40">

            <h1 className="text-2xl font-semibold">
              Loading Events...
            </h1>

          </div>

        ) : (

          <>

            {events.length === 0 ? (

              <div className="flex justify-center items-center h-40">

                <h1 className="text-2xl text-slate-400">
                  No Events Available
                </h1>

              </div>

            ) : (

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {events.map((event) => (

                  <div
                    key={event.id}
                    className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-blue-500 transition duration-300"
                  >

                    <h2 className="text-3xl font-bold mb-3">
                      {event.title}
                    </h2>

                    <p className="text-slate-400 mb-5">
                      {event.description}
                    </p>

                    <div className="space-y-3">

                      <div className="flex justify-between">

                        <span className="text-slate-400">
                          Date
                        </span>

                        <span>
                          {event.date}
                        </span>

                      </div>

                      <div className="flex justify-between">

                        <span className="text-slate-400">
                          Time
                        </span>

                        <span>
                          {event.time}
                        </span>

                      </div>

                      <div className="flex justify-between">

                        <span className="text-slate-400">
                          Venue
                        </span>

                        <span>
                          {event.venue}
                        </span>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </>

        )}

      </div>

    </div>
  );
}

export default Events;