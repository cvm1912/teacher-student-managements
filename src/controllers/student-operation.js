const {Students} = require('../models');

async function createStudent(req, res){
    try{
        const {name, email, age, isActive} = req.body;
        const newStudent = await Students.create(req.body);
        res.status(201).json(newStudent);
    }catch(error){
        console.error('Error creating student:', error.message);
        res.status(500).json({ error: 'Failed to create student' });
    }
}


async function getAllStudents(req,res){
    try{
        const students = await Students.findAll({ order: [['name', 'ASC']], limit: 5 });
        const totalStudents = await Students.count();
        res.set('X-Total-Count', totalStudents);
        res.status(200).json(students);

    }catch(error){
        console.error('Error fetching students:', error.message);
        res.status(500).json({ error: 'Failed to fetch students' });
    }
}


async function getStudentByEmail(req, res){
    try{
        const {email} = req.params;
        const student = await Students.findOne({where: {email}});
        res.status(200).json(student);
    }
    catch(error){
        console.error('Error fetching student by email:', error.message);
        res.status(500).json({ error: 'Failed to fetch student' });
    }
}


async function getStudentById(req, res){
    try{
        const {id} = req.params;
        const student = await Students.findByPk(id);
        res.status(200).json(student);

    }catch(error){
        console.error('Error fetching student by id:', error.message);
        res.status(500).json({ error: 'Failed to fetch student' });
    }
}

async function updateStudent(req, res) {
    try {
        const { id } = req.params;
        const student = await Students.findByPk(id);
        if (!student) return res.status(404).json({ error: 'Student not found' });

        await student.update(req.body);
        res.status(200).json(student);
    } catch (error) {
        console.error('Error updating student:', error.message);
        res.status(500).json({ error: 'Failed to update student' });
    }
}

async function deleteStudent(req,res){
    try{
        const {id} = req.params;
        const student = await Students.findByPk(id);
        if(!student) return res.status(404).json({error: 'Student not found'});

        await student.destroy();
        res.status(200).json({message: 'Student deleted successfully'});

    }
    catch(error){
        console.error('Error deleting student:', error.message);
        res.status(500).json({ error: 'Failed to delete student' });
    }
}


async function destroyisActive(req, res) {
    try{
        const { id } = req.params;
        const student = await Students.findByPk(id);
        if (!student) return res.status(404).json({ error: 'Student not found' });

        await student.destroy({ where: { isActive: true } });
        res.status(200).json({ message: 'isActive destroyed successfully' });

    }catch(error){
        console.error('Error destroying isActive:', error.message);
        res.status(500).json({ error: 'Failed to destroy isActive' });
    }
}

module.exports = {
    createStudent,
    getAllStudents,
    getStudentByEmail,
    getStudentById,
    updateStudent,
    deleteStudent
};

