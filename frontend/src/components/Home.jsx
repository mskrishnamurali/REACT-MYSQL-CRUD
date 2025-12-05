import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
    const [students, setStudents] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); // Initialize useNavigate

    // Fetch all students
    useEffect(() => {
        axios
            .get('http://localhost:9090/api/v1/student/getall')
            .then((response) => {
                if (response.data.success) {
                    setStudents(response.data.data);
                } else {
                    setError('Failed to fetch students');
                }
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                setError('Error fetching data');
            });
    }, []);

    // Delete Student Function
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                const response = await axios.delete(`http://localhost:9090/api/v1/student/delete/${id}`);
                if (response.data.success) {
                    // Remove the deleted student from the list
                    setStudents(students.filter(student => student.id !== id));
                } else {
                    alert('Failed to delete student.');
                }
            } catch (error) {
                console.error('Error deleting student:', error);
                alert('Error deleting student.');
            }
        }
    };

    return (
        <div className='container my-5'>
            <div className='text-center'>
                <h1 className='mb-4'>Student Records</h1>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </div>
            <div className='d-flex justify-content-end mb-3'>
                <button
                    className='btn btn-success'
                    onClick={() => navigate('/create')} // Navigate to the "Create" page
                >
                    <i className="bi bi-plus-circle"></i> Create New Student
                </button>
            </div>
            <table className='table table-striped table-bordered'>
                <thead className='thead-dark'>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {error ? (
                        <tr>
                            <td colSpan="4" className="text-center">Unable to load data.</td>
                        </tr>
                    ) : students.length > 0 ? (
                        students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>
                                    <button className='btn btn-sm btn-info' onClick={() => navigate(`/read/${student.id}`)}>
                                        <i className="bi bi-eye"></i> Read
                                    </button>
                                    <button className='btn btn-sm btn-primary mx-2' onClick={() => navigate(`/edit/${student.id}`)}>
                                        <i className="bi bi-pencil"></i> Edit
                                    </button>
                                    <button className='btn btn-sm btn-danger' onClick={() => handleDelete(student.id)}>
                                        <i className="bi bi-trash"></i> Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="text-center">Loading data...</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Home;
