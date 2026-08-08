import React, { useEffect, useState } from "react";
import { getPatients } from '../api/api';
import NavBar from './NavBar';

function PatientList() {
        const [patients, setPatients] = useState([]);

        useEffect(() => {
                loadPatients();
        }, []);

        const loadPatients = async () => {
                try{
                        const res = await getPatients();
                        setPatients(res.data);
                }catch(e){
                        setPatients([]);
                }
        };

        return (
                <>
                    <NavBar />
                    <div className="container">
                        <div className="card list-card">
                            <h2>👥 Patient Management</h2>
                            <p className="muted">Registered patients in the system</p>
                            {patients.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-state-icon">📋</div>
                                    <div className="empty-state-text">No patients registered yet. Start by adding new patient records.</div>
                                </div>
                            ) : (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Name</th>
                                            <th>Age</th>
                                            <th>Gender</th>
                                            <th>Phone</th>
                                            <th>Registered</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {patients.map((p) => (
                                            <tr key={p.id}>
                                                <td>#{p.id}</td>
                                                <td><strong>{p.name}</strong></td>
                                                <td>{p.age} yrs</td>
                                                <td>{p.gender}</td>
                                                <td>{p.phone || '—'}</td>
                                                <td>{new Date(p.created_at).toLocaleDateString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </>
        );
}

export default PatientList;