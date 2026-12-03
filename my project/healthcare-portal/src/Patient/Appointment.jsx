import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../Api/axios";

function Appointment() {
  const location = useLocation();
  const navigate = useNavigate();
  const doctor = location.state?.doctor;

  const [formData, setFormData] = useState({
    problem: "",
    days: "",
    start_time: "",
    end_time: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const patientId = localStorage.getItem("patient_id");
    const token = localStorage.getItem("token");

    if (!patientId || !token) {
      alert("Please login as a patient before booking an appointment.");
      navigate("/login");
      return;
    }

    if (!doctor?.id) {
      alert("Please select a doctor before booking an appointment.");
      navigate("/doctor-search");
      return;
    }

    const appointmentData = {
      patient: Number(patientId),
      doctor: Number(doctor.id),
      problem: formData.problem.trim(),
      days: Number(formData.days),
      start_time: formData.start_time,
      end_time: formData.end_time,
    };

    setLoading(true);
    try {
      const response = await API.post("appointments/", appointmentData, {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      alert(response.data.message || "Appointment booked successfully.");
      navigate("/appointment-history");
    } catch (error) {
      console.error("Appointment booking error:", error.response?.data || error);
      const data = error.response?.data;
      const message =
        data?.message ||
        (data && typeof data === "object"
          ? Object.entries(data)
              .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(", ") : messages}`)
              .join("\n")
          : "Unable to book appointment. Please try again.");
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-blue-600 text-center">
          Book an Appointment
        </h1>

        {doctor && (
          <div className="mt-6 rounded-xl bg-blue-50 border border-blue-100 p-4">
            <h2 className="font-bold text-blue-700">Selected Doctor</h2>
            <p className="mt-2"><strong>Name:</strong> {doctor.name}</p>
            <p><strong>Specialization:</strong> {doctor.specialization}</p>
            <p><strong>Email:</strong> {doctor.email}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Health Problem
            </label>
            <textarea
              name="problem"
              value={formData.problem}
              onChange={handleChange}
              required
              rows="3"
              placeholder="Describe your health problem"
              className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Problem Duration (days)
            </label>
            <input
              type="number"
              name="days"
              min="1"
              value={formData.days}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Preferred Start Time
            </label>
            <input
              type="time"
              name="start_time"
              value={formData.start_time}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Preferred End Time
            </label>
            <input
              type="time"
              name="end_time"
              value={formData.end_time}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/doctor-search")}
              className="flex-1 rounded-lg border border-gray-300 py-3 font-semibold text-gray-700 hover:bg-gray-50"
            >
              Back to Doctors
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Appointment;
