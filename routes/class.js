const express = require('express');
const students = require('../models/student_models');
const Class = require('../models/class_model');
const route = express.Router();

//add a new class
route.post('/add', async (req, res) => {
    //object destructuring
    const {className, students, courses} = req.body;

    if(!className) {
        return res.status(400).send({msg: 'class name is required'});
    }

    try {
       const newClass = new Class({})
       newClass.className = className;
       newClass.students = students || []
       newClass.courses = courses

       await newClass.save();
         res.status(201).send({msg: 'ok', msg: 'classroom created successfully', newClass});
    }catch (error) {
       console.error(error);
       res.status(500).send({msg: 'server error'});
    } 
});

//add student to class
route.post('/add-student', async (req, res) => {
    const {classId, studentId} = req.body;  

    if(!classId || !studentId) {
        return res.status(400).send({msg: 'classId and studentId are required'});
    }

    try {
        const student = await students.findById(studentId);
        if(!student) {
            return res.status(404).send({msg: 'student not found'});
        }
        const classRoom = await Class.findById(classId);
        if(!classRoom) {
            return res.status(404).send({msg: 'class not found'});
        }

        //check if student is already in class
        if (student.class && student.class !== "not asigned") {
            return res.status(400).send({msg: 'student is already assigned to a class'});
        }

        //add student to class
        classRoom.students.push(studentId);
        await classRoom.save(); 

        //update student's document to add class
        student.class = classId;
        await student.save();

        return res.status(200).send({msg: 'student added to class successfully', classRoom, student});

    } catch (error) {
        console.error(error);
        res.status(500).send({msg: 'server error'});
    }
})    
   
module.exports = route;