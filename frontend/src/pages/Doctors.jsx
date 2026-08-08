import React, { useEffect, useState } from 'react';
import NavBar from '../components/NavBar';
import { getDoctors } from '../api/api';

function Doctors(){
	const [doctors, setDoctors] = useState([]);

	useEffect(()=>{
		async function load(){
			try{
				const res = await getDoctors();
				setDoctors(res.data);
			}catch(e){ setDoctors([]) }
		}
		load();
	},[])

	return (
		<>
			<NavBar />
			<div className="container">
				<div className="card list-card">
					<h2>👨‍⚕️ Medical Team</h2>
					<p className="muted">Expert doctors and specialists available for patient care</p>
					{doctors.length === 0 ? (
						<div className="empty-state">
							<div className="empty-state-icon">👨‍⚕️</div>
							<div className="empty-state-text">No doctors registered in the system yet.</div>
						</div>
					) : (
						<table>
							<thead>
								<tr>
									<th>ID</th>
									<th>Doctor Name</th>
									<th>Specialization</th>
									<th>Experience</th>
									<th>Contact</th>
								</tr>
							</thead>
							<tbody>
								{doctors.map(d=> (
									<tr key={d.id}>
										<td>#{d.id}</td>
										<td><strong>{d.name}</strong></td>
										<td>{d.specialization}</td>
										<td>{d.experience} yrs</td>
										<td>{d.phone||'—'}</td>
									</tr>
								))}
							</tbody>
						</table>
					)}
				</div>
			</div>
		</>
	)
}

export default Doctors;
