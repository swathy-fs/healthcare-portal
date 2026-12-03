
import { Link } from "react-router-dom";
function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          HealthCare+
        </h1>
<div className="flex gap-6 text-gray-600">
  <a href="/" className="hover:text-blue-600">
    Home
  </a>

  <a href="/doctor-search" className="hover:text-blue-600">
    Doctors
  </a>

  <a href="/login" className="hover:text-blue-600">
    Patient Login
  </a>

  <a href="/doctorLogin" className="hover:text-blue-600">
    Doctor Login
  </a>
</div>
      </nav>

      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 to-cyan-500 text-white px-8 py-20">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-blue-100 text-lg mb-3">
              Your Health, Our Priority
            </p>

            <h2 className="text-5xl font-bold leading-tight mb-6">
              Online Healthcare
              <br />
              Consultation
            </h2>

            <p className="text-lg text-blue-100 mb-8">
              Consult with qualified doctors easily and conveniently
              from anywhere.
            </p>

                        <Link to="/login" className="inline-block bg-white text-blue-600 px-7 py-3 rounded-lg font-semibold shadow-lg hover:bg-blue-50 transition" > Book Appointment </Link>
          </div>

          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-xl">

            <h3 className="text-2xl font-semibold mb-6">
              Why Choose Us?
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <div className="bg-white text-blue-600 p-3 rounded-full">
                  ✓
                </div>
                <p>Qualified Doctors</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white text-blue-600 p-3 rounded-full">
                  ✓
                </div>
                <p>Easy Appointment Booking</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white text-blue-600 p-3 rounded-full">
                  ✓
                </div>
                <p>Convenient Online Consultation</p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-8 py-16">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">
          Our Services
        </h2>

        <p className="text-center text-gray-500 mb-10">
          Healthcare made simple and accessible
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-md
            hover:shadow-xl hover:-translate-y-2 transition">
            <div className="text-4xl mb-4">👨‍⚕️</div>
            <h3 className="text-xl font-bold mb-3">
              Find Doctors
            </h3>
            <p className="text-gray-500">
              Find doctors based on your healthcare needs.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md
            hover:shadow-xl hover:-translate-y-2 transition">
            <div className="text-4xl mb-4">📅</div>
      
            <p className="text-gray-500">
              Schedule your appointment quickly and easily.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md
            hover:shadow-xl hover:-translate-y-2 transition">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-bold mb-3">
              Online Consultation
            </h3>
            <p className="text-gray-500">
              Connect with doctors for convenient consultation.
            </p>
          </div>

        </div>
      </section>
      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-6">
        <p>© 2026 HealthCare+ | Online Healthcare Consultation Portal</p>
      </footer>

    </div>
  );
}

export default Home;