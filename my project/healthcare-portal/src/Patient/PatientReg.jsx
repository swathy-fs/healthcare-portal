import React, { useState } from "react";
import API from "../Api/axios";

function PatientReg() {

  // Store patient details
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    mobile: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit registration data to Django
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await API.post("patient/register/", {
        username: formData.fullName.trim().replace(/\s+/g, "_"),
        email: formData.email,
        password: formData.password,
        mobile: formData.mobile
      });

      alert(response.data.message);

      // Clear form
      setFormData({
        fullName: "",
        email: "",
        password: "",
        mobile: ""
      });

      // Navigate to login
      window.location.href = "/login";

    } catch (error) {

      console.log(error.response?.data || error.message);

      alert(
        JSON.stringify(
          error.response?.data || "Registration failed"
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          Patient Registration
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Create your healthcare account
        </p>

        <form onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="mt-6">
            <label className="block text-gray-700 font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div className="mt-5">
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="mt-5">
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Phone */}
          <div className="mt-5">
            <label className="block text-gray-700 font-medium mb-2">
              Phone Number
            </label>

            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Register
          </button>

        </form>

        {/* Login */}
        <p className="text-center text-gray-500 mt-5">
          Already have an account?

          <a
            href="/login"
            className="text-blue-600 font-semibold ml-1 cursor-pointer hover:text-blue-800"
          >
            Login
          </a>
        </p>

      </div>

    </div>
  );
}

export default PatientReg;

