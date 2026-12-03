import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Api/axios";

function DoctorSearch() {
  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch doctors from Django database
  useEffect(() => {
    API.get("doctors/")
      .then((response) => {
        setDoctors(response.data);
      })
      .catch((error) => {
        console.error("Error fetching doctors:", error);
        setError("Unable to load doctors. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Search doctors by specialization
  const filteredDoctors = doctors.filter((doctor) =>
    doctor.specialization
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-3xl shadow-md p-8 mb-8">
          <p className="text-sm text-blue-600 font-semibold">
            HEALTHCARE+ DOCTOR SEARCH
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Find the Right Doctor 👨‍⚕️
          </h1>

          <p className="text-gray-500 mt-2">
            Search doctors based on their specialization.
          </p>

          {/* Search Box */}
          <div className="mt-6 relative">
            <span className="absolute left-4 top-3.5 text-xl">
              🔎
            </span>

            <input
              type="text"
              placeholder="Search specialization e.g. Cardiologist"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Results Heading */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Available Doctors
            </h2>

            <p className="text-sm text-gray-400 mt-1">
              {filteredDoctors.length} doctor(s) found
            </p>
          </div>
        </div>

        {/* Loading Message */}
        {loading ? (
          <p className="text-center text-blue-600 font-semibold">
            Loading doctors...
          </p>
        ) : error ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-sm">
            <p className="text-red-600">{error}</p>
          </div>
        ) : filteredDoctors.length > 0 ? (

          /* Doctor Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition"
              >

                {/* Doctor Profile */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-3xl">
                    🩺
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {doctor.name}
                    </h3>

                    <p className="text-blue-600 font-semibold text-sm">
                      {doctor.specialization}
                    </p>
                  </div>
                </div>

                {/* Doctor Details */}
                <div className="mt-5 bg-slate-50 rounded-2xl p-4">
                  <p className="text-xs text-gray-400">
                    EMAIL
                  </p>

                  <p className="font-semibold text-gray-700 mt-1 break-all">
                    {doctor.email}
                  </p>

                  <p className="text-xs text-gray-400 mt-4">
                    MOBILE NUMBER
                  </p>

                  <p className="font-semibold text-gray-700 mt-1">
                    {doctor.mobile}
                  </p>
                </div>

                {/* Button */}
          
                <button
  
                type="button"
                         onClick={() =>
                  navigate("/doctor-details", { state: { doctor } })
                   }
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                 >
                  View Doctor
                </button>

              </div>
            ))}
          </div>

        ) : (

          /* No Doctors Found */
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <div className="text-5xl mb-4">
              🔎
            </div>

            <h3 className="text-xl font-bold text-gray-700">
              No Doctors Found
            </h3>

            <p className="text-gray-400 mt-2">
              Try searching for another specialization.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default DoctorSearch;
