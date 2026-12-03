import { useLocation, useNavigate } from "react-router-dom";

function DoctorDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const doctor = location.state?.doctor;

  if (!doctor) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-xl font-bold text-gray-700">
          Doctor details not found
        </h2>

        <button
          onClick={() => navigate("/doctor-search")}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Back to Doctor Search
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white max-w-lg w-full rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-blue-600 text-center">
          Doctor Details
        </h1>

        <div className="text-center mt-6">
          <div className="text-6xl">🩺</div>

          <h2 className="text-2xl font-bold mt-4">
            {doctor.name}
          </h2>

          <p className="text-blue-600 font-semibold mt-2">
            {doctor.specialization}
          </p>
        </div>

        <div className="mt-8 bg-slate-50 rounded-xl p-5">
          <p className="text-gray-500 text-sm">Email</p>
          <p className="font-semibold break-all">{doctor.email}</p>

          <p className="text-gray-500 text-sm mt-5">Mobile</p>
          <p className="font-semibold">{doctor.mobile}</p>
        </div>

        <button
          onClick={() =>
            navigate("/appointment", {
              state: { doctor }
            })
          }
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
        >
          Book Appointment
        </button>

        <button
          onClick={() => navigate("/doctor-search")}
          className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
        >
          Back to Doctor Search
        </button>

      </div>
    </div>
  );
}

export default DoctorDetails;