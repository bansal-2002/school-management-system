const formidable = require("formidable")
const path = require("path");

const Teacher = require("../models/teacher.model")
const fs = require("fs");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose")
const { scheduler } = require("timers/promises");
require("dotenv").config();
module.exports = {
  
  registerTeacher: async (req, res) => {
    try {
      const form = new formidable.IncomingForm({multiples: true});
      form.parse(req, async (err, fields, files) => {
        const teacher = await Teacher.findOne({email: fields.email[0]})
        console.log(fields)
        if(teacher)
        {
          return res.status(409).json({success: false,message: "email is already registered"})
        }else{
        const photo = files.image[0];
        let filePath = photo.filepath;
        let originalFileName = photo.originalFilename.replace(" ", "_");
        let newPath = path.join(
          __dirname,
          process.env.TEACHER_IMAGE_PATH,
          originalFileName
        );

        let photoData = fs.readFileSync(filePath);
        fs.writeFileSync(newPath, photoData);

        let salt = bcrypt.genSaltSync(10);
        let hashPassword = bcrypt.hashSync(fields.password[0], salt);
        const newTeacher = new Teacher({
          school: req.user.schoolId,
              Teacher: req.user.TeacherId,
              email: fields.email[0],
              name: fields.name[0],
           
              age: fields.age[0],
              gender:fields.gender[0],
              qualification: fields.qualification[0],
              phone_no: fields.phone_no[0],
              teacher_img: originalFileName,
              password:hashPassword,
        });
        let savedTeacher = await newTeacher.save();
        
        res.status(200).json({
          success: true,
          data: savedTeacher,
          message: "Teacher saved successfully",
        });
      }
      });
    } catch (error) {
      console.log("error", error);
      res
        .status(500)
        .json({ success: false, message: "Teacher is not save" });
    }
  },
  loginTeacher: async (req, res) => {
  console.log(req.body)
    try {
      const teacher = await Teacher.findOne({ email: req.body.email });
      if (teacher) {
        const auth = bcrypt.compareSync(req.body.password, teacher.password);
        if (auth) {
          const jwtSecret = process.env.JWT_SECRET;
          const token = jwt.sign
            ({
              id: teacher._id,
              teacherId: teacher.teacher,
              name: teacher.Teacher_name,
              schoolId: teacher.school,
              image_url: teacher.teacher_img,
              role:"TEACHER"
            },
            jwtSecret)
          

          res.header("Authorization", token);
          res.status(200).json({
            success: true,
            message: "Login Successfully",
            user: {
              id: teacher._id,
              StudentId: teacher.Teacher,
              Teacher_name: teacher.Teacher_name,
              image_url: teacher.teacher_image,
              role: "TEACHER",
              schoolId: teacher.schoolId,
            },
          });
        } else {
          res
            .status(401)
            .json({ success: false, message: "Password is not correct" });
        }
      } else {
        res
          .status(401)
          .json({ success: false, message: "Email is not registered" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error [Teacher Login]",
      });
    }
  },
  getTeacherWithQuery: async (req, res) => {

    try {
        const filterQuery = {};
        const TeacherId = req.user.TeacherId;
        filterQuery['Teacher'] = TeacherId;

        if(req.query.hasOwnProperty('search'))
        {
            filterQuery['name']  = {$regex: req.query.search,$options:"i"}

        }
        const teachers = await Teacher.find(filterQuery)
          res.status(200).json({
            success: true,
            message: "success in fetching all Teacher",
            teachers,
          });
    } catch (error) {
        console.log(error); 
    }
  },
 getTeacherOwnData: async (req, res) => {
    try {
      const id = req.user.id; // role
      const teacherId = req.user.TeacherIdId;
      const teacher = await Teacher .findOne({ _id: id, teacher: teacherId }).select(['-password']);
      if (teacher) {
        res.status(200).json({ success: true, teacher });
      } else {
        res.status(404).json({ success: false, message: "Teacher not found" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error [ GET OWN TEACHER DATA] ",
      });
    }
  },
  getTeacherWithId: async (req, res) => {
     
    try {
      const id = req.params.id; // role
      const teacherId = req.user.TeacherId;
      const teacher = await Teacher.findOne({ _id: id, school: teacherId }).select(['-password']);
      if (teacher) {
        res.status(200).json({ success: true, teacher});
      } else {
        res.status(404).json({ success: false, message: "Teacher not found" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error [ GET OWN TEACHER DATA] ",
      });
    }
  },
  updateTeacher: async (req, res) => {
    try {
      const id = req.params.id;
  
     
      const schoolId = req.params.schoolId;

      const form = new formidable.IncomingForm({multiples: true,keepExtensions: true});
      form.parse(req, async (err, fields, files) => {
        if(err)
        {
          return res.status(500).json({success: false,message: 'Error parsing the data'})
        }
        
        const teacher = await Teacher.findOne({ _id: id});

       
        
        if (!teacher) {
          return res.status(404).json({ success: false, message: "Teacher not found" });
      }
       
        if (files.image) {
          console.log(files)
          const photo = files.image[0];
          let filePath = photo.filepath;
          let originalFileName = photo.originalFilename.replace(" ", "_");

          if (teacher.teacher_img) {
            let oldImagePath = path.join( __dirname,process.env.TEACHER_IMAGE_PATH,teacher.teacher_img);
            if (fs.existsSync(oldImagePath)) {
              fs.unlinkSync(oldImagePath, (error) => {
                console.log("error deleting old image", error);
              });
            }
          }

          let newPath = path.join(__dirname,process.env.TEACHER_IMAGE_PATH,originalFileName);

          let photoData = fs.readFileSync(filePath);
          fs.writeFileSync(newPath, photoData);
          Object.keys(fields).forEach((key) => {
            teacher[key] = fields[key][0];
          });
          teacher['teacher_img'] = originalFileName
          if(fields.password)
          {
            let salt = bcrypt.genSaltSync(10);
            let hashPassword = bcrypt.hashSync(fields.password[0], salt);
            teacher['password'] = hashPassword 
          }
          
        }
        else{
          Object.keys(fields).forEach((key) => {
            teacher[key] = fields[key][0];
          });
        }
        await teacher.save();
        res.status(200).json({success:true,message: 'Teacher updated successfully',teacher})
      });
    } catch (error) {
      console.log("error", error);
      res.status(500).json({ success: false, message: "Teacher updated failed" });
    }
  },
  deleteTeacherWithId: async(req,res)=>{
    try {
      const id = req.params.id;
      const schoolId = req.params.schoolId;
      console.log(id)
      await Teacher.findOneAndDelete({_id:id})
      const teachers = await Teacher.find({school: schoolId})
      res.status(200).json({success: true,message: "Teacher Deleted succesfully",teachers})
    } catch (error) {
      console.log(error)
      res.status(500).json({success: false,message: 'Teacher not deleted'})
    }
  }
};
