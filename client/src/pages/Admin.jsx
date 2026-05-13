import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  addDoc
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

import toast from "react-hot-toast";

function Admin() {

  const [users, setUsers] = useState([]);

  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);

  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: ""
  });

  useEffect(() => {

    fetchUsers();

    fetchEvents();

  }, []);

  // Fetch Users
  const fetchUsers = async () => {

    try {

      const querySnapshot = await getDocs(
        collection(db, "users")
      );

      const userList = [];

      querySnapshot.forEach((doc) => {

        userList.push({
          id: doc.id,
          ...doc.data()
        });

      });

      setUsers(userList);

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };

  // Fetch Events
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

    } catch (error) {

      console.log(error);
    }
  };

  // Delete User
  const handleDelete = async (id) => {

    try {

      await deleteDoc(doc(db, "users", id));

      toast.success("User Deleted");

      fetchUsers();

    } catch (error) {

      console.log(error);

      toast.error("Failed to delete");
    }
  };

  // Form Change
  const handleChange = (e) => {

    setEventData({
      ...eventData,
      [e.target.name]: e.target.value
    });
  };

  // Create Event
  const handleCreateEvent = async (e) => {

    e.preventDefault();

    try {

      toast.loading("Creating event...");

      await addDoc(collection(db, "events"), {
        ...eventData,
        createdAt: new Date()
      });

      toast.dismiss();

      toast.success("Event Created Successfully!");

      setEventData({
        title: "",
        description: "",
        date: "",
        time: "",
        venue: ""
      });

      fetchEvents();

    } catch (error) {

      toast.dismiss();

      console.log(error);

      toast.error("Failed to create event");
    }
  };

  return (

    <div className="bg-slate-950 min-h-screen text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-10 right-0 w-[350px] h-[350px] bg-yellow-500 blur-[140px] opacity-20"></div>

      {/* Admin Header */}
      <div className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-xl border-b border-yellow-500/20 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <h1 className="text-3xl font-extrabold text-yellow-400">
            Super Admin Panel
          </h1>

          <button
            onClick={() => {

              localStorage.removeItem("isAdmin");

              window.location.href = "/";
            }}
            className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-2xl font-semibold transition shadow-lg"
          >
            Logout
          </button>

        </div>

      </div>

      <div className="pt-32 px-6 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-12">

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Admin Dashboard
          </h1>

          <p className="text-slate-400 text-lg">
            Manage alumni members, events, and platform activity.
          </p>

        </div>

        {/* Analytics */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">

          <div className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 shadow-xl">

            <h2 className="text-slate-400 mb-4 text-lg">
              Total Alumni
            </h2>

            <h1 className="text-6xl font-bold text-yellow-400">
              {users.length}
            </h1>

          </div>

          <div className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 shadow-xl">

            <h2 className="text-slate-400 mb-4 text-lg">
              Total Events
            </h2>

            <h1 className="text-6xl font-bold text-yellow-400">
              {events.length}
            </h1>

          </div>

          <div className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 shadow-xl">

            <h2 className="text-slate-400 mb-4 text-lg">
              Platform Status
            </h2>

            <h1 className="text-4xl font-bold text-green-400">
              Active
            </h1>

          </div>

        </div>

        {/* Create Event */}
        <div className="bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 mb-12 shadow-2xl">

          <h2 className="text-4xl font-bold text-yellow-400 mb-8">
            Add New Event
          </h2>

          <form onSubmit={handleCreateEvent}>

            <div className="grid md:grid-cols-2 gap-5">

              <input
                type="text"
                name="title"
                placeholder="Event Title"
                value={eventData.title}
                onChange={handleChange}
                className="bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

              <input
                type="text"
                name="date"
                placeholder="Event Date"
                value={eventData.date}
                onChange={handleChange}
                className="bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

              <input
                type="text"
                name="time"
                placeholder="Event Time"
                value={eventData.time}
                onChange={handleChange}
                className="bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

              <input
                type="text"
                name="venue"
                placeholder="Venue"
                value={eventData.venue}
                onChange={handleChange}
                className="bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
              />

            </div>

            <textarea
              name="description"
              placeholder="Event Description"
              rows="5"
              value={eventData.description}
              onChange={handleChange}
              className="w-full mt-5 bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-yellow-400 transition"
            ></textarea>

            <button
              type="submit"
              className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-2xl font-bold transition duration-300 shadow-lg"
            >
              Create Event
            </button>

          </form>

        </div>

        {/* Users Table */}
        {loading ? (

          <div className="flex justify-center items-center h-40">

            <h1 className="text-2xl font-semibold text-yellow-400">
              Loading Users...
            </h1>

          </div>

        ) : (

          <div className="overflow-x-auto bg-slate-900/90 backdrop-blur-xl border border-yellow-500/20 rounded-3xl shadow-2xl">

            <table className="w-full">

              <thead className="bg-slate-800">

                <tr>

                  <th className="p-5 text-left">
                    Name
                  </th>

                  <th className="p-5 text-left">
                    Branch
                  </th>

                  <th className="p-5 text-left">
                    Passing Year
                  </th>

                  <th className="p-5 text-left">
                    Role
                  </th>

                  <th className="p-5 text-left">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {users.map((user) => (

                  <tr
                    key={user.id}
                    className="border-t border-slate-800 hover:bg-slate-800/40 transition"
                  >

                    <td className="p-5">
                      {user.name}
                    </td>

                    <td className="p-5">
                      {user.branch}
                    </td>

                    <td className="p-5">
                      {user.passingYear}
                    </td>

                    <td className="p-5 capitalize text-yellow-400 font-medium">
                      {user.role}
                    </td>

                    <td className="p-5">

                      <button
                        onClick={() => handleDelete(user.id)}
                        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl font-semibold transition"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default Admin;