import axios from "axios";


const API = axios.create({
    baseURL: "http://127.0.0.1:8000/api/"
});

// Patients
export const getPatients = () => API.get("/patients/");
export const createPatient = (data) => API.post("/patients/", data);

// Doctors
export const getDoctors = () => API.get("/doctors/");

// Appointments
export const getAppointments = () => API.get("/appointments/");
export const createAppointment = (data) => API.post("/appointments/", data);

// Billing
export const getBills = () => API.get("/billings/");
export const createBill = (data) => API.post("/billings/", data);

export default API;