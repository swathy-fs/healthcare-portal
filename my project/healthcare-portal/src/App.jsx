import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./Pages/Home";
import './App.css'
import Login from "./Pages/Login";
import PatientReg from "./Patient/PatientReg";
import Appointment from "./Patient/Appointment";
import DoctorReg from "./Doctor/DoctorReg";
import DoctorLogin from "./Doctor/DoctorLogin";
import DoctorAppointment from "./Doctor/DoctorAppointment";
import DoctorSearch from "./Patient/DoctorSearch";
import DoctorDetails from "./Doctor/DoctorDetails";
import AppointmentHistory from "./Patient/AppointmentHistory";
function App() {
 

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/patient" element={<PatientReg/>}/>
        <Route path="/appointment" element={<Appointment/>}/>
        <Route path="/doctor" element={<DoctorReg/>}/>
        <Route path="/doctorLogin" element={<DoctorLogin/>}/>
        <Route path="/doctor-appoint" element={<DoctorAppointment/>}/>
        <Route path="/doctor-search" element={<DoctorSearch/>}/>
        <Route path="/doctor-details" element={<DoctorDetails />} />
        <Route  path="/appointment-history"   element={<AppointmentHistory />}/>
      </Routes>
      </BrowserRouter>
 
    </>
  );
}

export default App;
