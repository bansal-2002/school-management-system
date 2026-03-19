const formidable = require("formidable")
const path = require("path");
const Student = require("../models/student.model");
const fs = require("fs");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose")
const { scheduler } = require("timers/promises");
require("dotenv").config();
module.exports = {
  
  registerStudent: async (req, res) => {
    try {
      const form = new formidable.IncomingForm({multiples: true});
      form.parse(req, async (err, fields, files) => {
        const student = await Student.findOne({email: fields.email[0]})
        console.log(fields)
        if(student)
        {
          return res.status(409).json({success: false,message: "email is already registered"})
        }else{
        const photo = files.image[0];
        let filePath = photo.filepath;
        let originalFileName = photo.originalFilename.replace(" ", "_");
        let newPath = path.join(
          __dirname,
          process.env.STUDENT_IMAGE_PATH,
          originalFileName
        );

        let photoData = fs.readFileSync(filePath);
        fs.writeFileSync(newPath, photoData);

        let salt = bcrypt.genSaltSync(10);
        let hashPassword = bcrypt.hashSync(fields.password[0], salt);
        const newStudent = new Student({
          school: req.user.schoolId,
              Student: req.user.StudentId,
              email: fields.email[0],
              name: fields.name[0],
              student_class:fields.student_class[0],
              age: fields.age[0],
              gender:fields.gender[0],
              parents: fields.parents[0],
              phone_no: fields.phone_no[0],
              student_img: originalFileName,
              password:hashPassword,
        });
        console.log(fields.student_class[0])
        let savedStudent = await newStudent.save();
        res.status(200).json({
          success: true,
          data: savedStudent,
          message: "Student is registered successfully",
        });
      }
      });
    } catch (error) {
      console.log("error", error);
      res
        .status(500)
        .json({ success: false, message: "Student " });
    }
  },
  loginStudent: async (req, res) => {
  
    try {
      const student = await Student.findOne({ email: req.body.email });
      if (student) {
        const auth = bcrypt.compareSync(req.body.password, student.password);
        if (auth) {
          const jwtSecret = process.env.JWT_SECRET;
          const token = jwt.sign
            ({
              id: student._id,
              StudentId: student._id,
              name: student.name, // update
              image_url: student.student_img,
              schoolId: student.school,
              role:"STUDENT"
            },
            jwtSecret)
          
          console.log("token " , token)
          res.header("Authorization", token);
          res.status(200).json({
            success: true,
            message: "Login Successfully",
            user: {
              id: student._id,
              StudentId: student._id,
              schoolId: student.school,
              Student_name: student.Student_name,
              owner_name: student.owner_name,
              image_url: student.student_image,
              role: "STUDENT",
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
        message: "Internal server error [Student Login]",
      });
    }
  },
  getStudentWithQuery: async (req, res) => {

    try {
        const filterQuery = {};
        const StudentId = req.user.StudentId;
        filterQuery['Student'] = StudentId;

        if(req.query.hasOwnProperty('search'))
        {
            filterQuery['name']  = {$regex: req.query.search,$options:"i"}

        }
        if(req.query.hasOwnProperty("student_class"))
        {
            filterQuery['student_class'] = req.query.student_class;
        }
        
        const students = await Student.find(filterQuery).populate("student_class","class_text class_num");
          res.status(200).json({
            success: true,
            message: "success in fetching all Students",
            students,
          });
    } catch (error) {
        console.log(error);
        
    }

   
  },
  getStudentOwnData: async (req, res) => {
     
    try {
      const id = req.user.id; // role
      // const studentId = req.user.StudentId;
      const student = await Student.findById({ _id: id }).select(['-password']).populate("student_class","class_text class_num");
      if (student) {
        res.status(200).json({ success: true, student });
      } else {
        res.status(404).json({ success: false, message: "Student not found" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error [ GET OWN Student DATA] ",
      });
    }
  },
  getStudentWithId: async (req, res) => {
     
    try {
      const id = req.params.id; // role
      const studentId = req.user.StudentId;
      const student = await Student.findOne({ _id: id, school: studentId }).select(['-password']);
      if (student) {
        res.status(200).json({ success: true, student });
      } else {
        res.status(404).json({ success: false, message: "Student not found" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error [ GET OWN Student DATA] ",
      });
    }
  },
  updateStudent: async (req, res) => {
    try {
      const id = req.params.id;
      console.log(id)
      // const schoolId = req.params.schoolId; 
      const form = new formidable.IncomingForm({multiples: true,keepExtensions: true});
      form.parse(req, async (err, fields, files) => {
        if(err)
        {
          return res.status(500).json({success: false,message: 'Error parsing the data'})
        }
        const schoolId = fields.schoolId
        console.log("school id",schoolId)
        const student = await Student.findOne({ _id: id});

        if (!student) {
          return res.status(404).json({ success: false, message: "Student not found" });
      }
       
        if (files.image) {
          console.log(files)
          const photo = files.image[0];
          let filePath = photo.filepath;
          let originalFileName = photo.originalFilename.replace(" ", "_");

          if (student.student_img) {
            let oldImagePath = path.join( __dirname,process.env.STUDENT_IMAGE_PATH,student.student_img);
            if (fs.existsSync(oldImagePath)) {
              fs.unlinkSync(oldImagePath, (error) => {
                console.log("error deleting old image", error);
              });
            }
          }

          let newPath = path.join(__dirname,process.env.STUDENT_IMAGE_PATH,originalFileName);

          let photoData = fs.readFileSync(filePath);
          fs.writeFileSync(newPath, photoData);
          Object.keys(fields).forEach((key) => {
            student[key] = fields[key][0];
          });
          student['student_img'] = originalFileName;
          if(fields.password)
          {
            let salt = bcrypt.genSaltSync(10);
            let hashPassword = bcrypt.hashSync(fields.password[0], salt);
            student['password'] = hashPassword 
          }
          
        }
        else{
          Object.keys(fields).forEach((key) => {
            student[key] = fields[key][0];
          });
        }
        await student.save();
        res.status(200).json({success:true,message: 'Student updated successfully',student})
      });
    } catch (error) {
      console.log("error", error);
      res.status(500).json({ success: false, message: "Student updated failed" });
    }
  },
  deleteStudentWithId: async(req,res)=>{
    try {
      const id = req.params.id;
      const schoolId = req.params.schoolId;
      console.log(id)
      await Student.findOneAndDelete({_id:id})
      const students = await Student.find({school: schoolId})
      res.status(200).json({success: true,message: "Student Deleted succesfully",students})
    } catch (error) {
      console.log(error)
      res.status(500).json({success: false,message: 'Student not deleted'})
    }
  }
};
