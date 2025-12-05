const express = require('express');
const { getStudent, getStudentById, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');

const router = express.Router();

router.get('/getall', getStudent);
router.get('/get/:id', getStudentById);
router.post('/create', createStudent);
router.put('/update/:id', updateStudent); 
router.delete('/delete/:id',deleteStudent)
module.exports = router;
