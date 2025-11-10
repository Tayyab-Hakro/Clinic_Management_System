import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function MyProfile() {
  const { id } = useParams(); // get patient id from URL
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch patient profile from backend
  const getPatientProfile = async () => {
    try {
      console.log("Fetching patient with id:", id);
      const response = await axios.get(`http://localhost:3000/api/user/getprofile/${id}`);
      console.log("Patient profile fetched:", response.data);
      setPatient(response.data.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching patient:", err);
      setError('Failed to fetch patient profile');
      setLoading(false);
    }
  };

  useEffect(() => {
    getPatientProfile();
  }, [id]);

  if (loading) {
    return <div className="mt-10 text-center text-gray-600">Loading patient profile...</div>;
  }

  if (error) {
    return <div className="mt-10 text-center text-red-500">{error}</div>;
  }

  if (!patient) {
    return <div className="mt-10 text-center text-gray-600">No patient found</div>;
  }

  return (
    <div className="max-w-md p-6 mx-auto mt-10 bg-white shadow-lg rounded-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-center text-gray-800">Patient Profile</h1>

      <div className="space-y-4">
        <p><span className="font-semibold text-gray-700">Name:</span> {patient.name}</p>
        <p><span className="font-semibold text-gray-700">Email:</span> {patient.email}</p>
        <p><span className="font-semibold text-gray-700">Phone:</span> {patient.phone}</p>
        <p><span className="font-semibold text-gray-700">Age:</span> {patient.age}</p>
        <p><span className="font-semibold text-gray-700">Gender:</span> {patient.gender}</p>
        <p><span className="font-semibold text-gray-700">Address:</span> {patient.address}</p>
      </div>
    </div>
  );
}

export default MyProfile;
