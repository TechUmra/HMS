import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// components
import PatientList from "./components/PatientList";

// pages
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Billing from "./pages/Billing";

function App() {
return ( <Router> <Routes>
<Route path="/" element={<Home />} />
<Route path="/patients" element={<PatientList />} />
<Route path="/doctors" element={<Doctors />} />
<Route path="/billing" element={<Billing />} /> </Routes> </Router>
);
}

export default App;
