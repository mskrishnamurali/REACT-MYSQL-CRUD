import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // Hook to get the route parameter
import axios from 'axios';

function Read() {
    const { id } = useParams(); // Get the student ID from the URL
    const [student, setStudent] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            axios
                .get(`http://localhost:9090/api/v1/student/get/${id}`) // Ensure this matches the backend route
                .then((response) => {
                    if (response.data.success) {
                        setStudent(response.data.studentDetails); // Corrected to match the API structure
                    } else {
                        setError("Unable to fetch student details");
                    }
                })
                .catch((error) => {
                    setError("Error fetching student details");
                    console.error("API error:", error);
                });
        } else {
            setError("Invalid student ID");
        }
    }, [id]);

    return (
        <div className="container my-5">
            <h2>Student Details</h2>
            {error ? (
                <p style={{ color: 'red' }}>{error}</p>
            ) : student ? (
                <div>
                    <p><strong>ID:</strong> {student.id}</p>
                    <p><strong>Name:</strong> {student.name}</p>
                    <p><strong>Email:</strong> {student.email}</p>
                </div>
            ) : (
                <p>Loading student details...</p>
            )}
        </div>
    );
}

export default Read;
