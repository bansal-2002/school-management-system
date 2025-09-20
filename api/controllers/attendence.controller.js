const Attendence = require('../models/attendence.model')
const moment = require("moment")
module.exports={
    markAttendence: async(req,res)=>{
        try {
           
            const {studentId,date,status,classId} = req.body;
            const schoolId = req.body.schoolId
            // console.log("school id",schoolId)
            const newAttendence = new Attendence({
                student: studentId,
                date,
                status,
                class: classId,
                school: schoolId, 
            })
            console.log("saved new attendence",newAttendence)
            await newAttendence.save();
            res.status(200).json(newAttendence)
        } catch (error) {
            res.status(500).json({status: false,message: 'server error in saving the attendence'})
            
        }

    },
    getAttendence: async(req,res)=>{

       try {
        
        console.log("req params",req.params.studentId)
        const {studentId} = req.params;
        // const studentId = req.params.studentId;
        console.log(studentId)
        const attendence = await Attendence.find({student: studentId}).populate('student')
       
        res.status(200).json({status: true,message:"Successfully fetching attendence",attendence})
       } catch (error) {

         res.status(500).json({status: false,message: 'server error in getting the attendence'})
       } 
    },
    getAttendenceByClassId:async(req,res)=>{
        try {
            const schoolId = req.body.schoolId
            const classId = req.params.classId
            const classAttendence = await Attendence.find({class:classId})
            res.status(200).json({success:true,message:"Attendence fetched successfiully of class",classAttendence})
        } catch (error) {
            console.log(error)
            res.status(504).json({success:false,message:"Something went wrong!"})
        }
        
    },
    updateAttendence: async(req,res)=>{
        try {
            const schoolId = req.body.schoolId;
            const teacherId = req.params.id;

            await Attendence.findOneAndUpdate({teacher: teacherId,school:schoolId,student:studentId},{$set:{
                status
            }})
            const attendenceAfterUpdate = Attendence.findOne({student:studentId})
            res.status(200).json({success:true,message: "Attendence updated successfully",attendenceAfterUpdate})
        } 
        catch (error) {
            res.status(200).json({success:false,message:"Something went wrong"})
        }
        

    },
    checkAttendence: async(req,res)=>{
        
        try {
            const today = moment().startOf('day')
           
            const attendenceForToday = await Attendence.findOne({
                class: req.params.classId,
              
                date: {
                    // 00:00 hrs to 23:59
                    $gte:today.toDate(),
                    $lt:moment(today).endOf('day').toDate(),
                }

            })
            if(attendenceForToday){
                return res.status(200).json({attendenceTaken:  true,message: "Attendence already taken"})
            }
            else{
                return res.status(200).json({attendenceTaken: false,message: "No attendence taken yet for today"})
            }
        } catch (error) {
                res.status(500).json({status: false,message: 'server error in checking the attendence'})
            
        }

    }
}