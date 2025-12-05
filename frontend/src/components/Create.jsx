import React, { useState } from 'react';

function Create() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState(null); // State to show success/error messages

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Prepare the data to send
        const studentData = { name, email };

        try {
            const response = await fetch('http://localhost:9090/api/v1/student/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData),
            });

            const result = await response.json();

            if (response.ok) {
                setMessage({ type: 'success', text: 'Student created successfully!' });
                setName('');
                setEmail('');
            } else {
                setMessage({ type: 'error', text: result.message || 'Error creating student' });
            }
        } catch (error) {
            console.error('Error:', error);
            setMessage({ type: 'error', text: 'Something went wrong, please try again' });
        }
    };

    return (
        <div className="container my-5">
            <h2>Create New Student</h2>

            {message && (
                <div className={`alert alert-${message.type === 'success' ? 'success' : 'danger'}`} role="alert">
                    {message.text}
                </div>
            )}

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
                <button type="submit" className="btn btn-success">
                    Submit
                </button>
            </form>
        </div>
    );
}

export default Create;
