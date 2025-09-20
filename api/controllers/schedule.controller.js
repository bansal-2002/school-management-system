const Subject = require('../models/subject.model')
const Teacher = require('../models/teacher.model')
const Class = require('../models/class.model')
// const Exam = require('../models/examination.model')
const Schedule = require('../models/schedule.model')
module.exports={
    
    getScheduleWithClass: async (req,res)=>{
   
        try {
            
            const classId = req.params.id;
 
            const schoolId = req.user.schoolId;
            
            const schedules = await Schedule.find({class: classId}).populate(['teacher','subject'])
            res.status(200).json({success: true,message: 'Successfully getting schedule',data: schedules})
        } catch (error) {
            console.log(error)
            res.status(501).json({success: false,message:'Server error in getting schedule'})
        }
    },
    createSchedule: async(req,res)=>{
        try {
            console.log(req.user)
            const newSchedule = new Schedule({
                school:req.user.schoolId,
           
                 teacher: req.body.teacher,
                 subject: req.body.subject,
                 class: req.body.selectedClass,
                 startTime: req.body.startTime,
                 endTime: req.body.endTime,
                 
            })
            await newSchedule.save();
            res.status(200).json({success: true,message: "Successfully created the schedule"})
        } catch (error) {
            return res.status(500).json({success: false,message: "server error in creating schedule"})
        }
    },
    fetchWithId: async (req,res)=>{
   
        try {
            
            const id = req.params.id;
 
            const schoolId = req.user.schoolId;
            
            const schedule = (await Schedule.find({school: schoolId,_id: id}))[0]
            res.status(200).json({success: true,message: 'Successfully getting schedule',data: schedule})
        } catch (error) {
            console.log(error)
            res.status(501).json({success: false,message:'Server error in getting schedule'})
        }
    },
    updateScheduleWithId: async(req,res)=>{
        try {
            const id = req.params.id;
            await Schedule.findOneAndUpdate({_id:id},{$set:{...req.body}});
            const scheduleAfterUpdate = await Class.findOne({_id:id})
            res.status(200).json({success: true,message: "Successfully updated the schedule",data: scheduleAfterUpdate})
        } catch (error) {
            console.log(error)
            return res.status(500).json({success: false,message: "server error in updating schedule"})
        }
    },
    deleteScheduleWithId: async(req,res)=>{
        try {
            let id = req.params.id;
            let schoolId = req.user.schoolId
      
            await Schedule.findOneAndDelete({_id:id,school: schoolId})
            res.status(200).json({success: true,message: "Successfully Deleting schedule"})
         
           
            
        } catch (error) {
            console.log(error)
            return res.status(500).json({success: false,message: "server error in deleting schedule"})
        }
        
    }
}