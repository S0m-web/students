const express = require('express');
const students = require('../models/student_models');
const route = express.Router();

//add a new student
route.post('/add', async (req, res) => {
    //object destructuring
    const {name, level, age} = req.body;

    if(!name || !level || !age) {
        return res.status(400).json({error: 'Please provide all required fields'});
    }

    try {
       const newStudent = new students();
       newStudent.name = name;
       newStudent.level = level;
       newStudent.age = age;

            await newStudent.save();
            res.status(201).send({msg: 'Student added successfully', student: newStudent});
        } catch (error) {
            console.error('Error adding student:', error);
            res.status(500).send({status: 'error', message: 'Failed to add student'});
        }
    
});

//get all students
route.get('/all', async (req, res) => {
    try {
        const allStudents = await students.find();
        res.status(200).send({msg: 'All students retrieved successfully', students: allStudents});
    } catch (error) {
        console.error('Error retrieving students:', error);
        res.status(500).send({status: 'error', message: 'Failed to retrieve students'});
    }
});

 //update a student by id
 route.put('/update', async (req, res) =>{
    const {id, name, level, age} = req.body;

    if(!id) {
        return res.status(400).send({status: 'error', msg: 'Please provide student ID'});
    }

    try {
        //find the student by id
        const student = await students.findById(id);
        if (!student) {
            return res.status(404).send({status: 'error', msg: 'Student not found'});
        }

        //update the student fields
        student.name = name || student.name;
        student.level = level || student.level;
        student.age = age || student.age;

        await student.save();
        res.status(200).send({status: 'success', msg: 'Student updated successfully', student});
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).send({status: 'error', message: 'Failed to update student'});
    }
});

//delete a student
route.delete('/delete', async (req, res) => {
    const {id} = req.body;

    //check if id is provided
    if(!id) {
        return res.status(400).send({status: 'error', msg: 'Please provide student ID'});
    }
    try {
        //find the student by id
        const student = await students.findById(id);
        if (!student){
            return res.status(404).send({status: 'error', msg: 'Student not found'});
        }

        //Delete the student
        await student.deleteOne();

        res.status(200).send({ status: 'ok', msg: 'Student deleted successfully' });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).send({ status: 'error', msg: 'Internal server error' });
    }
});

module.exports = route;