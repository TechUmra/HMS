import React, { useEffect, useState } from 'react';
import NavBar from '../components/NavBar';
import { getBills } from '../api/api';

function Billing(){
	const [bills, setBills] = useState([]);

	useEffect(()=>{
		async function load(){
			try{ const res = await getBills(); setBills(res.data) }catch(e){ setBills([]) }
		}
		load();
	},[])

	const getStatusBadge = (status) => {
		const color = status === 'paid' ? '#10b981' : '#ef4444';
		return <span style={{color, fontWeight: 'bold'}}>{status.toUpperCase()}</span>;
	};

	return (
		<>
			<NavBar />
			<div className="container">
				<div className="card list-card">
					<h2>💰 Billing & Invoices</h2>
					<p className="muted">Track and manage patient billing records</p>
					{bills.length === 0 ? (
						<div className="empty-state">
							<div className="empty-state-icon">📄</div>
							<div className="empty-state-text">No billing records found yet.</div>
						</div>
					) : (
						<table>
							<thead>
								<tr>
									<th>Invoice ID</th>
									<th>Patient</th>
									<th>Amount</th>
									<th>Status</th>
									<th>Date</th>
								</tr>
							</thead>
							<tbody>
								{bills.map(b => (
									<tr key={b.id}>
										<td>#{b.id}</td>
										<td>{b.patient}</td>
										<td>₹{parseFloat(b.amount).toFixed(2)}</td>
										<td>{getStatusBadge(b.status)}</td>
										<td>{new Date(b.created_at).toLocaleDateString()}</td>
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

export default Billing;
