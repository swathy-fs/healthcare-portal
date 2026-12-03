import React, { useState } from "react";
import API from "../Api/axios";

function DoctorReg() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    specialization: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.post("doctor/register/", {
        username: formData.name.trim().replace(/\s+/g, "_"),
        email: formData.email.trim(),
        password: formData.password,
        mobile: formData.mobile,
        specialization: formData.specialization,
      });

      alert(response.data.message);

      setFormData({
        name: "",
        email: "",
        password: "",
        mobile: "",
        specialization: "",
      });

    } catch (error) {
      console.log(error.response?.data || error.message);

      alert(
        JSON.stringify(
          error.response?.data || "Doctor registration failed"
        )
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          Doctor Registration
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Create your doctor account
        </p>

        <form onSubmit={handleSubmit}>

          <div className="mt-6">
            <label className="block text-gray-700 font-medium mb-2">
              Doctor Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter doctor name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div className="mt-5">
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div className="mt-5">
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div className="mt-5">
            <label className="block text-gray-700 font-medium mb-2">
              Mobile Number
            </label>

            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div className="mt-5">
            <label className="block text-gray-700 font-medium mb-2">
              Specialization
            </label>

            <input
              type="text"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              placeholder="Example: Cardiologist"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default DoctorReg;