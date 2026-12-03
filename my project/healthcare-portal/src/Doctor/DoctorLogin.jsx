import React, { useState } from "react";
import API from "../Api/axios";

function DoctorLogin() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    if (!formData.email.trim() || !formData.password) {
      alert("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("doctor/login/", {
        email: formData.email.trim(),
        password: formData.password,
      });

      if (!response.data.token || !response.data.doctor_id) {
        alert("Login response is incomplete. Please try again.");
        return;
      }

      localStorage.setItem("doctor_token", response.data.token);
      localStorage.setItem("doctor_id", response.data.doctor_id);
      localStorage.setItem("doctor_username", response.data.username);

      alert(response.data.message);

      window.location.href = "/doctor-appoint";

    } catch (error) {
      console.error("Doctor Login Error:", error.response?.data || error.message);

      const errorData = error.response?.data;

      if (errorData?.message) {
        alert(errorData.message);
      } else {
        alert("Unable to connect to the server. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          Doctor Login
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Login to your doctor account
        </p>

        <form onSubmit={handleSubmit}>

          <div className="mt-6">
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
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
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default DoctorLogin;