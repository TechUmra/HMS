import React, { useEffect, useState } from 'react';
import { getPatients, getDoctors, getAppointments, getBills } from '../api/api';
import NavBar from '../components/NavBar';

function Home(){
	const [counts, setCounts] = useState({
		patients: 0,
		doctors: 0,
		appointments: 0,
		bills: 0
	});

	const quotes = [
		{ text: "The greatest wealth is health.", author: "Virgil" },
		{ text: "Healing is a matter of time, but it is sometimes also a matter of opportunity.", author: "Hippocrates" },
		{ text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
		{ text: "Health is a state of complete physical, mental and social well-being.", author: "WHO" },
		{ text: "An ounce of prevention is worth a pound of cure.", author: "Benjamin Franklin" }
	];

	const [quote, setQuote] = useState(quotes[0]);

	useEffect(() => {
		setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
	}, []);

	useEffect(() => {
		async function load(){
			try{
				const p = await getPatients();
				const d = await getDoctors();
				const a = await getAppointments();
				const b = await getBills();
				setCounts({
					patients: p.data.length,
					doctors: d.data.length,
					appointments: a.data.length,
					bills: b.data.length
				});
			}catch(e){
				console.error("Error loading dashboard:", e);
			}
		}
		load();
	},[])

	return (
		<>
			<NavBar />
			<div className="container">
				<h1>Welcome to HMS</h1>
				<p className="muted">Healthcare Management System — Your Health, Our Priority</p>

				<div className="quote-section">
					<div className="quote">"{quote.text}"</div>
					<div className="quote-author">— {quote.author}</div>
				</div>

				<div className="dashboard">
					<div className="stat-card">
						<div className="stat-card-inner">
							<div className="stat-icon">👥</div>
							<div className="stat-title">Total Patients</div>
							<div className="stat-value">{counts.patients}</div>
						</div>
					</div>
					<div className="stat-card">
						<div className="stat-card-inner">
							<div className="stat-icon">👨‍⚕️</div>
							<div className="stat-title">Our Doctors</div>
							<div className="stat-value">{counts.doctors}</div>
						</div>
					</div>
					<div className="stat-card">
						<div className="stat-card-inner">
							<div className="stat-icon">📅</div>
							<div className="stat-title">Appointments</div>
							<div className="stat-value">{counts.appointments}</div>
						</div>
					</div>
					<div className="stat-card">
						<div className="stat-card-inner">
							<div className="stat-icon">💰</div>
							<div className="stat-title">Billing Records</div>
							<div className="stat-value">{counts.bills}</div>
						</div>
					</div>
				</div>

				<div className="list-card card">
					<h3>💡 System Overview</h3>
					<p className="muted">Welcome to our modern healthcare management platform. Use the navigation menu above to explore patient records, manage doctors, schedule appointments, and handle billing information.</p>
				</div>
			</div>
		</>
	)
}

export default Home;
