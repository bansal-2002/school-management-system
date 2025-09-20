const Class = require('../models/class.model')

const Student = require('../models/student.model')

const Exam = require('../models/examination.model')
const Schedule = require('../models/schedule.model')
module.exports={
    
    getAllClass: async (req,res)=>{
        try {
            const schoolId = req.user.schoolId;
            const getAllClass = await Class.find({school: schoolId})
            res.status(200).json({success: true,message: 'Successfully getting all classes',data: getAllClass})
        } catch (error) {
            console.log(error)
            res.status(501).json({success: false,message:'Server error in Getting all classes'})
        }
    },
    getSingleClass: async (req,res)=>{  
        try {
            const schoolId = req.user.schoolId;
            const classId = req.params.id;
            const classData = await Class.findOne({school: schoolId,_id: classId}).populate("attende")
            if (!classData) {
                return res.status(404).json({ success: false, message: 'Class not found', data: null });
            }
            res.status(200).json({success: true,message: 'Successfully getting single class',data: classData})
        } catch (error) {
            console.error("getSingleClass Error:", error.message, error);
            res.status(500).json({success: false, message: 'Server error in Getting single class'});
        }
    },
    getAttendeClass: async (req,res)=>{  
        try {
            const schoolId = req.user.schoolId;
            const attendeId = req.user.id;
            const classes = await Class.find({attende: attendeId})
            if (!classes) {
                return res.status(404).json({ success: false, message: 'Class not found', data: null });
            }
            res.status(200).json({success: true,message: 'Successfully in fetching attende class',data: classes})
        } catch (error) {
            console.error("getAttendeClass Error:", error.message, error);
            res.status(500).json({success: false, message: 'Server error in Getting attende class'});
        }
    },
    createClass: async(req,res)=>{
        try {
            
            console.log(req.body)
            const newClass = new Class({
                school:req.user.schoolId,
                class_text: req.body.class_text,
                class_num: req.body.class_num,
                attende: req.body.attende
            })
            
            await newClass.save();
            res.status(200).json({success: true,message: "Successfully created the class"})
        } catch (error) {
            return res.status(500).json({success: false,message: "server error in creating class"})
        }
    },
    updateClassWithId: async(req,res)=>{
        try {
            let id = req.params.id;
            // console.log("ID received:", id);
            console.log("Body:", req.body);
            await Class.findOneAndUpdate({_id:id},{$set:{...req.body}});
            const classAfterUpdate = await Class.findOne({_id:id})
            res.status(200).json({success: true,message: "Successfully updated the class",data: classAfterUpdate})
        } catch (error) {
            console.log("error",error)
            return res.status(500).json({success: false,message: "server error in updating class"})
        }
    },
    deleteClassWithId: async(req,res)=>{
        try {
            let id = req.params.id;
            let schoolId = req.user.schoolId
            const classStudentCount= (await Student.find({student_class: id,school: schoolId})).length;
            const classExamCount = (await Exam.find({class: id,school: schoolId})).length
            const classScheduleCount = (await Schedule.find({class: id,school: schoolId})).length;
            if((classStudentCount===0) && (classExamCount===0) && (classScheduleCount===0))
            {
                await Class.findOneAndDelete({_id:id,school: schoolId})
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