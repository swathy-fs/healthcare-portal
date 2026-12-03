import { useState, useEffect } from "react";
import API from "../Api/axios";

function DoctorAppointment() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      const token = localStorage.getItem("doctor_token");

      if (!token) {
        setError("Please login as a doctor.");
        setLoading(false);
        return;
      }

      try {
        const response = await API.get("doctor/appointments/", {
          headers: {
            Authorization: `Token ${token}`,
          },
        });

        setAppointments(response.data);
      } catch (err) {
        console.error("Appointment fetch error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load appointments. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const totalAppointments = appointments.length;

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length;

  const acceptedAppointments = appointments.filter(
    (appointment) => appointment.status === "Accepted"
  ).length;
const handleStatusUpdate = async (appointmentId, newStatus) => {
  const token = localStorage.getItem("doctor_token");

  try {
    const response = await API.patch(
      `doctor/appointments/${appointmentId}/status/`,
      { status: newStatus },
      {
        headers: {
          Authorization: `Token ${token}`,
        },
      }
    );

    // Update the appointment status on the screen
    setAppointments((previousAppointments) =>
      previousAppointments.map((appointment) =>
        appointment.id === appointmentId
          ? { ...appointment, status: response.data.status }
          : appointment
      )
    );

    alert(response.data.message);
  } catch (err) {
    console.error("Status update error:", err);
    alert(
      err.response?.data?.message || "Unable to update appointment status."
    );
  }
};
  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-white shadow-xl flex-col p-6">

        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 text-white w-11 h-11 rounded-xl flex items-center justify-center text-xl">
            🩺
          </div>

          <div>
            <h4 className="text-xl font-bold text-blue-600">
              HealthCare+
            </h4>

            <p className="text-xs text-gray-400">
              Doctor Portal
            </p>
          </div>
        </div>

        <nav className="space-y-3">

          <div className="bg-blue-600 text-white px-4 py-3 rounded-xl font-semibold shadow-md">
            📊 Dashboard
          </div>

          <div className="text-gray-600 px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition">
            📅 Appointments
          </div>

          <div className="text-gray-600 px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition">
            👥 Patients
          </div>

          <div className="text-gray-600 px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition">
            🩺 Health Records
          </div>

          <div className="text-gray-600 px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition">
            ⚙️ Settings
          </div>

        </nav>

        <div className="mt-auto bg-blue-50 rounded-xl p-4">
          <p className="text-sm text-gray-500">
            Logged in as
          </p>

          <p className="font-semibold text-gray-800">
            {localStorage.getItem("doctor_username") || "Doctor"}
          </p>
        </div>

      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 p-4 md:p-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>
            <p className="text-sm text-blue-600 font-semibold">
              DOCTOR DASHBOARD
            </p>

            <h2 className="text-3xl font-bold text-gray-800 mt-1">
              Good Morning, Doctor 👨‍⚕️
            </h2>

            <p className="text-gray-500 mt-1">
              Manage your patient appointments easily.
            </p>
          </div>

          <div className="bg-white px-5 py-3 rounded-xl shadow-sm">
            <p className="text-xs text-gray-400">
              Total Appointments
            </p>

            <p className="text-2xl font-bold text-blue-600">
              {totalAppointments}
            </p>
          </div>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

          <div className="bg-white px-6 py-4 rounded-2xl shadow-md border border-gray-100">
            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-400 text-sm">
                  Total Appointments
                </p>

                <p className="text-3xl font-bold text-gray-800 mt-2">
                  {totalAppointments}
                </p>
              </div>

              <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center text-xl">
                📅
              </div>

            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-400 text-sm">
                  Pending
                </p>

                <p className="text-3xl font-bold text-orange-500 mt-2">
                  {pendingAppointments}
                </p>
              </div>

              <div className="bg-orange-100 text-orange-500 w-12 h-12 rounded-xl flex items-center justify-center text-xl">
                ⏳
              </div>

            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-400 text-sm">
                  Accepted
                </p>

                <p className="text-3xl font-bold text-green-600 mt-2">
                  {acceptedAppointments}
                </p>
              </div>

              <div className="bg-green-100 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center text-xl">
                ✓
              </div>

            </div>
          </div>

        </div>

        {/* Appointment Section */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden">

          <div className="px-6 py-5 border-b border-gray-100">

            <h3 className="text-xl font-bold text-gray-800">
              Patient Appointments
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Review patient appointment requests.
            </p>

          </div>

          {loading ? (

            <div className="p-12 text-center">
              <p className="text-blue-600 font-semibold">
                Loading appointments...
              </p>
            </div>

          ) : error ? (

            <div className="p-12 text-center">
              <p className="text-red-500 font-semibold">
                {error}
              </p>
            </div>

          ) : appointments.length > 0 ? (

            <div className="p-6 space-y-6">

              {appointments.map((appointment) => (

                <div
                  key={appointment.id}
                  className="border border-gray-100 rounded-2xl p-5 shadow-sm"
                >

                  {/* Patient Profile */}
                  <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5 mb-6">

                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl">
                      👤
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 uppercase font-semibold">
                        Patient
                      </p>

                      <h4 className="text-xl font-bold text-gray-800">
                        {appointment.patientName}
                      </h4>

                      <p className="text-sm text-gray-500">
                        Appointment Request #{appointment.id}
                      </p>
                    </div>

                  </div>

                  {/* Appointment Details */}
                  <div className="grid md:grid-cols-2 gap-5">

                    <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
                      <p className="text-sm text-blue-500 font-semibold">
                        🩺 Health Problem
                      </p>

                      <p className="text-gray-800 font-medium mt-2">
                        {appointment.problem}
                      </p>
                    </div>

                    <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
                      <p className="text-sm text-purple-500 font-semibold">
                        📆 Problem Duration
                      </p>

                      <p className="text-gray-800 font-medium mt-2">
                        {appointment.days} days
                      </p>
                    </div>

                    <div className="bg-green-50 rounded-2xl p-5 border border-green-100">
                      <p className="text-sm text-green-600 font-semibold">
                        🕐 Start Time
                      </p>

                      <p className="text-gray-800 font-medium mt-2">
                        {appointment.startTime}
                      </p>
                    </div>

                    <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100">
                      <p className="text-sm text-orange-600 font-semibold">
                        🕐 End Time
                      </p>

                      <p className="text-gray-800 font-medium mt-2">
                        {appointment.endTime}
                      </p>
                    </div>

                  </div>

                  {/* Appointment Status */}
                  <div className="mt-6">
                    <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                      appointment.status === "Accepted"
                        ? "bg-green-100 text-green-700"
                        : appointment.status === "Cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {appointment.status || "Pending"}
                    </span>
                  </div>
{/* Accept and Reject Buttons */}
{appointment.status === "Pending" && (
  <div className="flex gap-3 mt-5">
    <button
      onClick={() => handleStatusUpdate(appointment.id, "Accepted")}
      className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition"
    >
      Accept
    </button>

    <button
      onClick={() => handleStatusUpdate(appointment.id, "Rejected")}
      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
    >
      Reject
    </button>
  </div>
)}
                </div>

              ))}

            </div>

          ) : (

            <div className="p-12 text-center">

              <div className="text-5xl mb-4">
                📅
              </div>

              <h3 className="text-xl font-bold text-gray-700">
                No Appointment Found
              </h3>

              <p className="text-gray-400 mt-2">
                Patient appointment requests will appear here.
              </p>

            </div>

          )}

        </div>

        {/* Patient Health Records */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-100 mt-8 p-6">

          <h3 className="text-xl font-bold text-gray-800">
            🩺 Patient Health Records
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            View past visits and prescriptions.
          </p>

          <div className="mt-5 bg-blue-50 rounded-2xl p-5">
            <p className="text-sm text-blue-600 font-semibold">
              📋 Past Visit
            </p>

            <p className="text-gray-800 font-semibold mt-2">
              General Consultation
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Previous consultation details will appear here.
            </p>
          </div>

          <div className="mt-4 bg-green-50 rounded-2xl p-5">
            <p className="text-sm text-green-600 font-semibold">
              💊 Prescription
            </p>

            <p className="text-gray-800 font-semibold mt-2">
              Prescription Details
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Medicines prescribed during previous visits.
            </p>
          </div>

        </div>

      </main>

    </div>
  );
}

export default DoctorAppointment;
