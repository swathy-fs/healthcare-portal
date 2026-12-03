import { useEffect, useState } from "react";
import API from "../Api/axios";

function AppointmentHistory() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login to view your appointments.");
        setLoading(false);
        return;
      }

      try {
        const response = await API.get("patient/appointments/", {
          headers: {
            Authorization: `Token ${token}`
          }
        });

        setAppointments(response.data);
      } catch (err) {
        console.log(err.response?.data || err.message);
        setError("Unable to load appointment history.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  // Cancel Appointment
  const handleCancel = async (appointmentId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    const token = localStorage.getItem("token");

    try {
      const response = await API.patch(
        `appointments/${appointmentId}/cancel/`,
        {},
        {
          headers: {
            Authorization: `Token ${token}`
          }
        }
      );

      alert(response.data.message);

      setAppointments((previousAppointments) =>
        previousAppointments.map((appointment) =>
          appointment.id === appointmentId
            ? { ...appointment, status: "Cancelled" }
            : appointment
        )
      );

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(
        error.response?.data?.message ||
        "Unable to cancel appointment."
      );
    }
  };

  // Status colors
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "text-orange-600 bg-orange-100";

      case "Accepted":
        return "text-green-600 bg-green-100";

      case "Rejected":
        return "text-red-600 bg-red-100";

      case "Cancelled":
        return "text-gray-600 bg-gray-200";

      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-600 text-center mb-8">
          My Appointment History
        </h1>

        {loading && (
          <p className="text-center text-gray-600">
            Loading appointments...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && appointments.length === 0 && (
          <p className="text-center text-gray-600">
            No appointments found.
          </p>
        )}

        <div className="grid gap-5">
          {appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <h2 className="text-xl font-bold text-blue-600 mb-4">
                Appointment #{appointment.id}
              </h2>

              <div className="bg-blue-50 rounded-xl p-4 mb-4">
                <h3 className="font-bold text-blue-700 mb-3">
                  Doctor Information
                </h3>
                {appointment.doctor ? (
                  <>
                    <p className="mb-2"><strong>Doctor Name:</strong> {appointment.doctor.name}</p>
                    <p className="mb-2"><strong>Specialization:</strong> {appointment.doctor.specialization}</p>
                    <p className="mb-2"><strong>Email:</strong> {appointment.doctor.email}</p>
                    <p><strong>Mobile:</strong> {appointment.doctor.mobile}</p>
                  </>
                ) : (
                  <p className="text-gray-500">No doctor assigned yet.</p>
                )}
              </div>

              <p className="mb-2">
                <strong>Problem:</strong> {appointment.problem}
              </p>

              <p className="mb-2">
                <strong>Duration:</strong> {appointment.days} days
              </p>

              <p className="mb-2">
                <strong>Start Time:</strong> {appointment.start_time}
              </p>

              <p className="mb-2">
                <strong>End Time:</strong> {appointment.end_time}
              </p>

              <p className="mt-3">
                <strong>Status:</strong>{" "}
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                    appointment.status
                  )}`}
                >
                  {appointment.status}
                </span>
              </p>

              {appointment.status === "Pending" && (
                <button
                  type="button"
                  onClick={() => handleCancel(appointment.id)}
                  className="mt-4 bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                >
                  Cancel Appointment
                </button>
              )}

            </div>
          ))}
        </div>

        <button
          onClick={() => window.location.href = "/appointment"}
          className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Book New Appointment
        </button>

      </div>
    </div>
  );
}

export default AppointmentHistory;