const Examination = require('../models/examination.model')
const Class = require('../models/class.model')
const Subject = require('../models/schedule.model')
const mongoose = require('mongoose')

module.exports = {
    createExaminationSchedule: async (req,res)=>{
        try {
           
            const schoolId = req.user.schoolId;
            const {classId , date,examType,subjectId} = req.body
            const newExam = new Examination({
                school: schoolId,
                class: classId, 
                subject: subjectId,
                examDate: date,
                examType:  examType
        })
        await newExam.save();
        res.status(200).json({success: true,message: "Successfully created exam"})
        
        } catch (error) {
            console.log(error)
            return res.status(500).json({success: false,message: "Error in creating exam"})
        }
        
    },
    updateExaminationSchedule: async(req,res)=>{
        try {
            const schoolId = req.params.schoolId;
            const examinationId = req.params.id;
            const {date,examType,subjectId} = req.body;
            await Examination.findOneAndUpdate({_id:examinationId,school: schoolId},{$set: {
                subject: subjectId,
                examDate: date,
                examType:  examType
            }})
            const examinationAfterUpdate = await Examination.findOne({_id:id})
            res.status(200).json({success: true,message: "Examination updated successfully",data: examinationAfterUpdate})
        } catch (error) {
            console.log(error);
            res.status(500).json({success: false,message: "error in updating examination schedule"})
        }
        

    },
    getAllExamination: async(req,res)=>{
        try {
            const schoolId = req.user.schoolId;
            const getAllExamination = await Examination.find().populate("subject")
            res.status(200).json({success: false,message: "Getting all exam Successfully",data: getAllExamination})
        } catch (error) {
           console.log(error);
           res.status(500).json({success: false,message: "Error in getting exam"}) 
        }
        
    },
    getExaminationByClass: async(req,res)=>{
        try {
            const schoolId = req.user.schoolId;
            const classId = req.params.classId;
            console.log("school id",schoolId)
            console.log("classid",classId)
            const examinations = await Examination.find({class: classId}).populate('subject','subject_name')
            res.status(200).json({success: true,examinations,meesage: "successfullt getting examination"})
        } catch (error) {
            console.log(error)
            res.status(500).json({success: false,message: "getting class error"}) 
        }
    },
    deleteExaminationSchedule: async(req,res)=>{
        try{
            let id = req.params.id;
            let schoolId = req.user.schoolId;
            await Examination.findOneAndDelete({_id: id,school: schoolId});
            res.status(200).json({success: false,message: "Examination deleted successfully"});
        }
        catch(error){
            console.log(error)
            res.status(500).json({success: false,message: "Error in Examination deletion"})
        }
    }
}