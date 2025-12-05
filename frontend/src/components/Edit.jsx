import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function Edit() {
    const { id } = useParams(); // Get student ID from URL
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        // Fetch student data when the component loads
        axios
            .get(`http://localhost:9090/api/v1/student/get/${id}`)
            .then((response) => {
                if (response.data.success) {
                    setName(response.data.studentDetails.name);
                    setEmail(response.data.studentDetails.email);
                }
            })
            .catch((error) => console.error("Error fetching student details:", error));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.put(`http://localhost:9090/api/v1/student/update/${id}`, {
                name,
                email
            });

            if (response.data.success) {
                alert("Student updated successfully!");
                navigate("/"); // Redirect to home page
            } else {
                alert("Failed to update student");
            }
        } catch (error) {
            console.error("Error updating student:", error);
            alert("An error occurred while updating.");
        }
    };

    return (
        <div className="container my-5">
            <h2>Edit Student</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                        type="text"
                        className="form-control"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    Update
                </button>
            </form>
        </div>
    );
}

export default Edit;

