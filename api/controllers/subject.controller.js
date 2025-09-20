const Subject = require('../models/subject.model')

// const Student = require('../models/student.model')

const Exam = require('../models/examination.model')
const Schedule = require('../models/schedule.model')
module.exports={
    
    getAllSubjects: async (req,res)=>{
        try {
            const schoolId = req.user.schoolId;
            const getAllSubjects = await Subject.find()
            res.status(200).json({success: true,message: 'Successfully getting all subjects',data: getAllSubjects})
        } catch (error) {
            console.log(error)
            res.status(501).json({success: false,message:'Server error in Getting all subject'})
        }
    },
    createSubject: async(req,res)=>{
        try {
            const newSubject = new Subject({
                school:req.user.schoolId,
                subject_name: req.body.subject_name,
                subject_codename: req.body.subject_codename,
            })
            await newSubject.save();
            res.status(200).json({success: true,message: "Successfully created the subject"})
        } catch (error) {
            return res.status(500).json({success: false,message: "server error in creating subject"})
        }
    },
    updateSubjectWithId: async(req,res)=>{
        try {
            const id = req.params.id;
            await Subject.findOneAndUpdate({_id:id},{$set:{...req.body}});
            const subjectAfterUpdate = await Class.findOne({_id:id})
            res.status(200).json({success: true,message: "Successfully updated the subject",data: subjectAfterUpdate})
        } catch (error) {
            console.log(error)
            return res.status(500).json({success: false,message: "server error in updating subject"})
        }
    },
    deleteSubjectWithId: async(req,res)=>{
        try {
            let id = req.params.id;
            let schoolId = req.user.schoolId
            
            const classExamCount = (await Exam.find({subject: id,school: schoolId})).length
            const classScheduleCount = (await Schedule.find({subject: id,school: schoolId})).length;
            if((classExamCount===0) && (classScheduleCount===0))
            {
                await Subject.findOneAndDelete({_id:id,school: schoolId})
                res.status(200).json({success: true,message: "Successfully Deleting Class"})
            }
            else{
                return res.status(500).json({success: false,message: "Class is already in use"})
            }
            
        } catch (error) {
            console.log(error)
            return res.status(500).json({success: false,message: "server error in deleting class"})
        }
        
    }
}