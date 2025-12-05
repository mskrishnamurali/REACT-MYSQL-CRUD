const db = require("../config/db");

// Get all students
const getStudent = async (req, res) => {
    try {
        const [data] = await db.query("SELECT * FROM new_table");

        if (data.length === 0) {
            return res.status(404).send({
                success: false,
                message: 'No students found'
            });
        }

        res.status(200).send({
            success: true,
            message: "Fetched all students successfully",
            totalStudents: data.length, // Corrected to check the length of the array
            data
        });
    } catch (error) {
        console.error("Error fetching students:", error);
        res.status(500).send({
            success: false,
            message: "Error fetching students",
            error: error.message // Better error message
        });
    }
}

// Get one student by ID
const getStudentById = async (req, res) => {
    try {
        const studentId = req.params.id;

        // Validate if studentId is provided and is a valid number
        if (!studentId || isNaN(studentId)) {
            return res.status(400).send({
                success: false,
                message: "Invalid student ID"
            });
        }

        // Execute query with parameterized input
        const [data] = await db.query("SELECT * FROM new_table WHERE id = ?", [studentId]);

        // Check if no records were found
        if (data.length === 0) {
            return res.status(404).send({
                success: false,
                message: "Student not found"
            });
        }

        // Success response
        res.status(200).send({
            success: true,
            message: "Student found",
            studentDetails: data[0], // Return the first (and only) student record
        });
    } catch (error) {
        console.error("Error fetching student by ID:", error);
        res.status(500).send({
            success: false,
            message: "Error fetching student by ID",
            error: error.message // Include the error message for easier debugging
        });
    }
}

const createStudent = async (req, res) => {
    console.log('Request body:', req.body); // Log the incoming body

    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).send({
                success: false,
                message: 'Name and email are required',
            });
        }

        // Additional validation or DB logic
        console.log('Creating student with:', { name, email });

        const query = "INSERT INTO new_table (name, email) VALUES (?, ?)";
        const [result] = await db.query(query, [name, email]);

        res.status(201).send({
            success: true,
            message: 'Student created successfully',
            data: {
                id: result.insertId,
                name,
                email,
            },
        });
    } catch (error) {
        console.error('Error in createStudent:', error);
        res.status(500).send({
            success: false,
            message: 'Error creating student',
            error: error.message,
        });
    }
};
const updateStudent = async (req, res) => {
    try {
        const studentId = req.params.id;

        // Validate ID
        if (!studentId || isNaN(studentId)) {
            return res.status(400).send({
                success: false,
                message: 'Invalid student ID',
            });
        }

        // Extract values
        const { name, email } = req.body;
        if (!name || !email) {
            return res.status(400).send({
                success: false,
                message: 'Name and email are required',
            });
        }

        // ✅ Fix SQL syntax (removed extra comma)
        const [data] = await db.query(
            'UPDATE new_table SET name=?, email=? WHERE id=?',
            [name, email, studentId]
        );

        // ✅ Check if any row was updated
        if (data.affectedRows === 0) {
            return res.status(404).send({
                success: false,
                message: "Student not found or no changes made",
            });
        }

        res.status(200).send({
            success: true,
            message: "Student details updated successfully",
        });
    } catch (error) {
        console.error("Error updating student:", error);
        res.status(500).send({
            success: false,
            message: "Error occurred while updating student details",
            error: error.message,
        });
    }
};
const deleteStudent = async (req, res) => {
    try {
        const studentId = req.params.id;

        // Validate student ID
        if (!studentId) {
            return res.status(400).send({
                success: false,
                message: "Provided ID is invalid",
            });
        }

        // Execute the DELETE query
        const [result] = await db.query('DELETE FROM new_table WHERE id = ?', [studentId]);

        // Check if any rows were deleted
        if (result.affectedRows === 0) {
            return res.status(404).send({
                success: false,
                message: "Student not found",
            });
        }

        // Success response
        res.status(200).send({
            success: true,
            message: 'Student deleted successfully',
        });
    } catch (error) {
        console.error("Error occurred while deleting student:", error);
        res.status(500).send({
            success: false,
            message: "Error occurred while deleting student",
            error: error.message,
        });
    }
};
module.exports = { getStudent, getStudentById, createStudent, updateStudent, deleteStudent };